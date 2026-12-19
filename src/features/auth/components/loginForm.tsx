"use client";
import styles from "@/features/users/components/RegisterForm.module.css";

export default function LoginForm() {
    function handleSubmit(event: React.SubmitEvent) {
        event.preventDefault();
    }

    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <h1 className={styles.title}>Entrar</h1>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="password">Senha</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <button type="submit">Entrar</button>
                    </div>
                </form>
            </div>
        </main>
    );
}