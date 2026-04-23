import React, { useEffect } from 'react';

const Produto = ({ produto }) => {
  const [dados, setDados] = React.useState(null);
  const url = `https://ranekapi.origamid.dev/json/api/produto/`;
  useEffect(() => {
    if(produto !== null)
    fetch(url+produto).then((response) => response.json()).then((json) => setDados(json));
  },[produto]);

  if(dados === null) return null;
  
  return (
    <div>
      <h1>{dados?.nome}</h1>
      <p>R$ {dados?.preco}</p>
    </div>
  );
};

export default Produto;