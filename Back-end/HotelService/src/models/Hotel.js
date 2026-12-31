
const { pool } = require('../config/database');

class Hotel {

    // Obter todos os hotéis
    static async findAll() {
        const [rows] = await pool.query(
            'SELECT * FROM hotels ORDER BY id ASC'
        );

        return rows;
    }

    // Obter hotel por ID
    static async findById(id) {
        const [rows] = await pool.execute(
            'SELECT * FROM hotels WHERE id = ?',
            [id]
        );

        return rows[0] || null;
    }

    // Adicionar hotel
    static async create(hotel) {
        const {
            name,
            description,
            address,
            city,
            country,
            stars,
        } = hotel;

        const [result] = await pool.execute(
            `INSERT INTO hotels
            (name, description, address, city, country,
             stars)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                name,
                description,
                address,
                city,
                country,
                stars?? true
            ]
        );

        return this.findById(result.insertId);
    }

    // Atualizar hotel
    static async update(id, hotel) {
        const fields = {
            name: 'name',
            description: 'description',
            address: 'address',
            city: 'city',
            country: 'country',
            stars: 'stars',
        };

        const updates = [];
        const values = [];

        for (const [key, column] of Object.entries(fields)) {
            if (hotel[key] !== undefined) {
                updates.push(`${column} = ?`);
                values.push(hotel[key]);
            }
        }

        if (updates.length === 0) {
            return this.findById(id);
        }

        values.push(id);

        await pool.execute(
            `UPDATE hotels SET ${updates.join(', ')}
             WHERE id = ?`,
            values
        );

        return this.findById(id);
    }

    // Remover hotel
    static async delete(id) {
        const [result] = await pool.execute(
            'DELETE FROM hotels WHERE id = ?',
            [id]
        );

        return result.affectedRows > 0;
    }
}

module.exports = Hotel;
