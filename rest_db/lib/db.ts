import mysql from 'mysql2/promise'

// Database connection pool
let pool: mysql.Pool | null = null
let lastPassword: string | undefined = undefined

export function getPool(): mysql.Pool {
  const currentPassword = process.env.DB_PASSWORD || ''
  
  // Pool'u yeniden oluştur eğer env değişkenleri değiştiyse
  if (!pool || currentPassword !== lastPassword) {
    if (pool) {
      pool.end().catch(console.error) // Eski pool'u kapat
    }
    lastPassword = currentPassword
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USER || 'root',
      password: currentPassword,
      database: process.env.DB_NAME || 'restaurantdb',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    })
  }
  return pool
}

// Helper function to execute queries
export async function query(sql: string, params?: any[]) {
  const connection = getPool()
  try {
    const [results] = await connection.execute(sql, params)
    return results
  } catch (error) {
    console.error('Database query error:', error)
    throw error
  }
}

