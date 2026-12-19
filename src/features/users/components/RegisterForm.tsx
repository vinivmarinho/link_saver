"use client";
import styles from "./RegisterForm.module.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();
    async function handleSubmit(event: React.SubmitEvent) {
        
        event.preventDefault();
        try {
        const response = await fetch("/api/users", {
            method: "POST",
            headers: {"Content-type": "application/json",},
            body: JSON.stringify({name, email, password})
        });

        
        if (!response.ok) {
            toast.error("Não foi possível cadastrar o usuário")
            return;
        }
        toast.success("Usuário cadastrado com sucesso!")
        setTimeout(() => {
            router.push("/login")
        }, 2000);
        
        } catch(error) {
            toast.error("Não foi possível cadastrar o usuário")
        }
    }
    return(
        <main className={styles.page}>
            <div className={styles.container}>
                <h1 className={styles.title}>Formulário de cadastro</h1>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <label htmlFor="name">Nome do usuário</label>
                        <input 
                        type="text" 
                        name="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="email">Email do usuário</label>
                        <input 
                        type="email" 
                        name="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="password">Senha do usuário</label>
                        <input 
                        type="password" 
                        name="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        />
                    </div>

                    <div className={styles.field}>
                        <button type="submit">Cadastrar usuário</button>
                    </div>
                </form>
            </div>
        </main>
    )
}