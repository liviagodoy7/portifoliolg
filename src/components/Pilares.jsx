import React from 'react';

// Importando as imagens CORRETAMENTE - caminho relativo
import projeto1Img from '../assets/projeto1.png';
import projeto2Img from '../assets/projeto2.png';
import projeto3Img from '../assets/projeto3.png';

const projetos = [
    { 
        titulo: "E-commerce Moderno", 
        imagem: projeto1Img, 
        descricao: "Post para equipe com datas",
    },
    { 
        titulo: "Site com Acessibilidade", 
        imagem: projeto2Img, 
        descricao: "Post para redes sociais de natal",
    },
    { 
        titulo: "Hospedagens Diferentes", 
        imagem: projeto3Img, 
        descricao: "Post para comunicado empresarial",
    }
];

export default function Pilares() {
  return (
    <section className="sec projetos">
      <h2 className="title">Mais projetos</h2>
      <div className="projetos-grid">
        {projetos.map((projeto, index) => (
            <div key={index} className="projeto-card">
                <img src={projeto.imagem} alt={projeto.titulo} className="projeto-img" />
                <h3>{projeto.titulo}</h3>
                <p>{projeto.descricao}</p>
            </div>
        ))}
      </div>
    </section>
  );  
}