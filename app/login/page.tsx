export default function LoginPage(){
    return(
        <main style={{padding: 24}}>
            <h1>Login</h1>
            <p>ここにログインフォームを作ります</p>

            <div style={{marginTop: 26, display: "grid", gap: 8, maxWidth: 320}}>
                <label>
                    Email
                    <input
                        type="email"
                        placeholder="user@example.com"
                        style={{ width: "100%", padding: 8, marginTop: 4}}
                    />
                </label>

                <label>
                    Password
                    <input
                        type="password"
                        placeholder="********"
                        style={{ width: "100%", padding: 8, marginTop: 4}}
                    />
                </label>

                <button style={{padding: 10, marginTop: 8}}>Sign in</button>
            </div>
        </main>
    );
}