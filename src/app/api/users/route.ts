import { NextRequest, NextResponse } from "next/server";
import { validateUser } from "@/features/users/validators/validateUser";


import { createUser } from "@/features/users/services/user.service";

export async function POST(request: NextRequest) {

    try {
        const result = await validateUser(request);
        if (result instanceof NextResponse) {
            return result;
        };
        
        const {name, email, password } = result;
        createUser(name, email, password);
        return NextResponse.json(
            {
                message: "Usuário cadastrado com sucesso!",
                user: {name, email},
            },
            {status: 201}
        )
    } catch(error) {
        console.error(error)
        return NextResponse.json(
            {message: "Erro ao processar a requisição."},
            {status: 500},
        );
    }
}