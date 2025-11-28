import React from 'react';

// Importando as imagens CORRETAMENTE - caminho relativo
import ecommerceImg from '../assets/ecommerce.png';
import acessibilidadeImg from '../assets/acessibilidade.png';
import hospedagensImg from '../assets/hospedagens.png';

const projetos = [
    { 
        titulo: "E-commerce Moderno", 
        imagem: ecommerceImg, 
        descricao: "Desenvolvimento de front-end com HTML e CSS para loja online",
        link: "https://liviagodoy7.github.io/godoy-photo/index.html"
    },
    { 
        titulo: "Site com Acessibilidade", 
        imagem: acessibilidadeImg, 
        descricao: "Foco em ferramentas e extensões acessíveis para TDAH",
        link: "https://liviagodoy7.github.io/hoquei.acessivel/"
    },
    { 
        titulo: "Hospedagens Diferentes", 
        imagem: hospedagensImg, 
        descricao: "Hospedagens em Infinityfree, Render e Github Pages",
        link: "https://liviagodoy7.github.io/hospedagens/"
    }
];

export default function Pilares() {
  return (
    <section className="sec projetos">
      <h2 className="title">Meus Projetos</h2>
      <div className="projetos-grid">
        {projetos.map((projeto, index) => (
            <div key={index} className="projeto-card">
                <img src={projeto.imagem} alt={projeto.titulo} className="projeto-img" />
                <h3>{projeto.titulo}</h3>
                <p>{projeto.descricao}</p>
                <a href={projeto.link} target="_blank" rel="noopener noreferrer" className="btn-link">
                    Ver Projeto
                </a>
            </div>
        ))}
      </div>
    </section>
  );  
}