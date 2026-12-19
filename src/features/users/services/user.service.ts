import { pool } from "@/app/lib/db";
import { hashPassword } from "@/features/auth/services/hashPassword";

export async function checkMaxUsersLimit() {
    /* Verificar quantas usuários existem */
    const result = await pool.query(`
        SELECT COUNT(*) AS total FROM users;`);
    const totalUsers = Number(result.rows[0].total);
    console.log(totalUsers);
    if (totalUsers >= 5) {
        return {
            ok: false,
            message: "Limite de usuários atingido"
        };
    }
    return {ok: true};
}

export async function createUser(name: string, email: string, password: string) {
    
    const limitCheck = await checkMaxUsersLimit();
    if (!limitCheck.ok) {
        return limitCheck
    };
    const passwordHash = await hashPassword(password);
    await pool.query(`INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)`, [name, email, passwordHash])
}