import { pool } from "@/app/lib/db";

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