import './Login.css';

export function Login() {
    return (
        <div className="login-area">
           <img src="/Logo PETshop.png" alt="/Logo PETshop" className="login-icon" />
           <div className="login-form">
                <input type="text" placeholder="EMAIL" className="login-input" />
                <input type="password" placeholder="SENHA" className="login-input" />
                <div className="aux-links">
                    <a href="#" className="aux-link">Esqueci minha senha</a>
                    <a href="#" className="aux-link">Ainda não sou cadastrado</a>
                </div>
                <button className="login-button">ENTRAR</button>
           </div>
        </div>

    )
}