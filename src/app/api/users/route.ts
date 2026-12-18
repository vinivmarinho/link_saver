import { NextRequest, NextResponse } from "next/server";
import { validateUser } from "@/features/users/validators/validateUser";
import { pool } from "@/app/lib/db";

export async function POST(request: NextRequest) {

    try {
        const result = await validateUser(request);
        if (result instanceof NextResponse) {
            return result;
        };
        const {name, email, password } = result;
        await pool.query(`INSERT INTO users (name, email, password_hash) values ($1, $2, $3)`, [name, email, password]);
        return NextResponse.json(
            {
                message: "Usuário cadastrado com sucesso!",
                user: {name, email},
            },
            {status: 201}
        )
    } catch(error) {
        return NextResponse.json(
            {message: "Erro ao processar a requisição."},
            {status: 500},
        );
    }
}