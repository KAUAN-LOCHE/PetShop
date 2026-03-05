import './Card.css';

interface Card{
    imagem_url: string;
    nome: string;
    preco: number;
}

export function Cards({imagem_url, nome, preco}: Card){
    return(
        <div className="card">
            <div className="card-image-container">
                <img className="card-image" src={imagem_url} alt={nome} />
                <p className="card-name">{nome}</p>
            </div>
            <div className="card-info">
                <p className="card-price">R$ {preco.toFixed(2)}</p>
                <button className='card-button'>Comprar</button>
            </div>
        </div>
    )
}