import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../config/database';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    console.log('=== DEBUG REGISTER ===');
    console.log('📝 Datos registro recibidos:', { 
      name: name || 'UNDEFINED', 
      email: email || 'UNDEFINED', 
      password: password ? '***' : 'UNDEFINED' 
    });

    // Validar campos requeridos
    if (!name || !email || !password) {
      console.log('❌ ERROR: Campos incompletos en registro');
      return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }

    // Verificar si el usuario ya existe
    console.log('🔍 Verificando si usuario existe...');
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      console.log('❌ ERROR: Usuario ya existe en la BD');
      return res.status(400).json({ error: 'El usuario ya existe' });
    }

    // Encriptar contraseña
    console.log('🔐 Hasheando password...');
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('✅ Password hasheado:', hashedPassword);

    // Insertar nuevo usuario
    console.log('💾 Insertando usuario en BD...');
    const result = await pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, hashedPassword]
    );

    const user = result.rows[0];
    console.log('✅ Usuario creado en BD:', user);

    // Verificar JWT_SECRET
    if (!process.env.JWT_SECRET) {
      console.log('❌ ERROR: JWT_SECRET no está definido');
      return res.status(500).json({ error: 'Error de configuración del servidor' });
    }

    // Generar token JWT
    console.log('🎫 Generando JWT...');
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log('🎉 REGISTRO EXITOSO para:', user.email);
    console.log('📤 Enviando respuesta al frontend...');
    console.log('=== FIN DEBUG REGISTER ===');

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.error('💥 ERROR EN REGISTER:');
    console.error('Mensaje:', error instanceof Error ? error.message : error);
    console.error('Stack:', error instanceof Error ? error.stack : 'No stack');
    
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    console.log('=== DEBUG LOGIN ===');
    console.log('📧 Email recibido:', email || 'UNDEFINED');
    console.log('🔐 Password recibido:', password ? '***' : 'UNDEFINED');

    // Validar campos requeridos
    if (!email || !password) {
      console.log('❌ ERROR: Email o password vacíos');
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    // Buscar usuario
    console.log('🔍 Buscando usuario en BD...');
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    console.log('👤 Usuarios encontrados:', result.rows.length);

    if (result.rows.length === 0) {
      console.log('❌ ERROR: Usuario no existe en la BD');
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const user = result.rows[0];
    console.log('✅ Usuario encontrado:', {
      id: user.id,
      name: user.name, 
      email: user.email
    });
    console.log('📝 Hash en BD:', user.password);

    // Verificar contraseña
    console.log('🔄 Comparando contraseñas con bcrypt...');
    const validPassword = await bcrypt.compare(password, user.password);
    console.log('🔑 Resultado comparación bcrypt:', validPassword);

    if (!validPassword) {
      console.log('❌ ERROR: Password incorrecto - bcrypt.compare devolvió false');
      console.log('💡 Posible causa: Password enviado no coincide con hash en BD');
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Verificar JWT_SECRET
    if (!process.env.JWT_SECRET) {
      console.log('❌ ERROR: JWT_SECRET no está definido');
      return res.status(500).json({ error: 'Error de configuración del servidor' });
    }

    // Generar token JWT
    console.log('🎫 Generando JWT...');
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log('🎉 LOGIN EXITOSO para:', user.email);
    console.log('📤 Enviando respuesta al frontend...');
    console.log('=== FIN DEBUG LOGIN ===');

    res.json({
      message: 'Login exitoso',
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });

  } catch (error) {
    console.error('💥 ERROR EN LOGIN:');
    console.error('Mensaje:', error instanceof Error ? error.message : error);
    console.error('Stack:', error instanceof Error ? error.stack : 'No stack');
    
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};