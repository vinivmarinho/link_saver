import {NextResponse, NextRequest } from "next/server";

export async function validateUser(request: NextRequest) {
    try {
        const {name, email, password } = await request.json();

        if (typeof (name) !== "string" || typeof email !== "string" || typeof password !== "string") {
            return NextResponse.json(
                {message: "Os campos possuem formatos inválidos"},
                {status: 400}
            )
        }
        
        if (!name.trim() || !email.trim() || !password.trim()) {
            return NextResponse.json(
                {message: "Todos os campos são obrigatórios"},
                {status: 400}
            );
        }

        

        if (password.length < 6 || password.length > 30) {
            return NextResponse.json(
                {message: "Senha deve possuir entre 6 e 30 caracteres"},
                {status: 400}
            )
        }
        return {name, email, password};
    } catch(error) {
        return NextResponse.json(
            {message: "Erro ao cadastrar usuário"},
            {status: 401}
        )
    }
}