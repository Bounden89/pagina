import { Request, Response } from 'express';
import pool from '../config/database';

export const uploadPhoto = async (req: Request, res: Response) => {
  try {
    const { userId } = (req as any).user;
    const { shirtSelected } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ error: 'No se proporcionó ninguna imagen' });
    }

    // Guardar en base de datos
    const result = await pool.query(
      'INSERT INTO photos (user_id, file_path, shirt_selected) VALUES ($1, $2, $3) RETURNING id',
      [userId, req.file.path, shirtSelected]
    );

    const photoId = result.rows[0].id;

    // Aquí integrarás con Gemini API después
    const processedImagePath = `/processed/${photoId}_processed.jpg`;

    res.status(201).json({
      message: 'Foto subida exitosamente',
      photoId: photoId,
      processedImage: processedImagePath
    });
  } catch (error) {
    console.error('Error subiendo foto:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const getPhotoHistory = async (req: Request, res: Response) => {
  try {
    const { userId } = (req as any).user;

    const result = await pool.query(
      `SELECT id, file_path, shirt_selected, created_at 
       FROM photos 
       WHERE user_id = $1 
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json({ photos: result.rows });
  } catch (error) {
    console.error('Error obteniendo historial:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};