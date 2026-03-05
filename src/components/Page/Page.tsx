import './Page.css';
import {Cards} from '../Card/Card';

export function Page(){
    const produtos = [
        {
            imagem_url: './Racao.png',
            nome: 'Ração para Cães',
            preco: 99.99
        }
        ,
        {
            imagem_url: './Brinquedos.png',
            nome: 'Brinquedos para Cães',
            preco: 29.99
        }
        ,
        {
            imagem_url: './SuperGreens.png',
            nome: 'Super Greens para Cães',
            preco: 49.99
        },
        {
            imagem_url: './Vasilha.png',
            nome: 'Vasilha para Cães',
            preco: 19.99
        }
        ,
          {
            imagem_url: './Racao.png',
            nome: 'Ração para Cães',
            preco: 99.99
        }
        ,
        {
            imagem_url: './Brinquedos.png',
            nome: 'Brinquedos para Cães',
            preco: 29.99
        }
        ,
        {
            imagem_url: './SuperGreens.png',
            nome: 'Super Greens para Cães',
            preco: 49.99
        },
        {
            imagem_url: './Vasilha.png',
            nome: 'Vasilha para Cães',
            preco: 19.99
        },
          {
            imagem_url: './Racao.png',
            nome: 'Ração para Cães',
            preco: 99.99
        }
        ,
        {
            imagem_url: './Brinquedos.png',
            nome: 'Brinquedos para Cães',
            preco: 29.99
        }
        ,
        {
            imagem_url: './SuperGreens.png',
            nome: 'Super Greens para Cães',
            preco: 49.99
        },
        {
            imagem_url: './Vasilha.png',
            nome: 'Vasilha para Cães',
            preco: 19.99
        }
    ]

    return(
        <div className="page">
            <div className="banner">
                <img src='./gato.png' alt='Banner' className='gato-banner'/>
                <div className="banner-text">
                    <p className="desconto">DESCONTOS DE ATÉ</p>
                    <p className="valor">60%</p>
                </div>
                <img src='./cachorro.png' alt='Banner' className='cachorro-banner'/>
            </div>

            <div className="product-list">
                {produtos.map((produto, index) => (
                    <Cards
                        key={index}
                        imagem_url={produto.imagem_url}
                        nome={produto.nome}
                        preco={produto.preco}
                    />
                ))}
            </div>

            <div className='contact-section'>

                <div className='contact-form'>
                    <input type="text" placeholder="EMAIL" className='contact-input'/>
                    <div className='nome-telefone'>
                        <input type="text" placeholder="NOME" className='contact-input'/>
                        <input type="text" placeholder="TELEFONE" className='contact-input'/>
                    </div>
                    <textarea placeholder="INSIRA SUA MENSAGEM" className='contact-input mensagem'></textarea>
                    <button className='contact-button'>ENVIAR</button>
                </div>

                <div className='map-container'>
                    <iframe title='mapa' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.1234567890123!2d-46.63330968412345!3d-23.55052068456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c123456789%3A0x123456789abcdef0!2sPETSHOP%20Endereço%20Exemplo!5e0!3m2!1spt-BR!2sbr!4v1700000000000" width="100%" height="300" style={{border: 0}} allowFullScreen loading="lazy"></iframe>
                </div>

            </div>
        </div>
    )

}