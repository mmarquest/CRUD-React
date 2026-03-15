import React, { useState } from 'react';



export default function App() {



  const [itens, setItens] = useState([]); 

  const [inputValor, setInputValor] = useState(''); 

  const [idEdicao, setIdEdicao] = useState(null); 



  const manipularEnvio = () => {

    if (inputValor.trim() === '') return; 



    if (idEdicao !== null) {



      const listaAtualizada = itens.map((item) =>

        item.id === idEdicao ? { ...item, nome: inputValor } : item

      );

      setItens(listaAtualizada);

      setIdEdicao(null); 

    } else {



      const novoItem = {

        id: Date.now(), 

        nome: inputValor

      };

      setItens([...itens, novoItem]); 

    }



    setInputValor(''); t

  };



  const prepararEdicao = (item) => {

    setInputValor(item.nome);

    setIdEdicao(item.id);

  };



  const removerItem = (id) => {

    const listaFiltrada = itens.filter((item) => item.id !== id);

    setItens(listaFiltrada);

  };



  return (

    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '400px' }}>

      <h1>Controle de Itens</h1>



      {}

      <div style={{ marginBottom: '20px' }}>

        <input

          type="text"

          value={inputValor}

          onChange={(e) => setInputValor(e.target.value)}

          placeholder="Digite um item..."

        />

        <button onClick={manipularEnvio}>

          {idEdicao !== null ? 'Salvar Alteração' : 'Adicionar'}

        </button>

      </div>



      {}

      <ul>

        {itens.map((item) => (

          <li key={item.id} style={{ marginBottom: '10px' }}>

            <span style={{ marginRight: '10px' }}>{item.nome}</span>

            

            {}

            <button onClick={() => prepararEdicao(item)}>Atualizar</button>

            

            {}

            <button 

              onClick={() => removerItem(item.id)} 

              style={{ marginLeft: '5px', color: 'red' }}

            >

              Remover

            </button>

          </li>

        ))}

      </ul>



      {itens.length === 0 && <p>Nenhum item cadastrado.</p>}

    </div>

  );

}