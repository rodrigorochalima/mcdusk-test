import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const portfolioData = {
    total: {
      valor: 386237.43,
      resultado: 36851.52,
      percentual: 9.5
    },
    categorias: [
      {
        nome: "Ações",
        valor: 141605.60,
        percentual: 36.7,
        resultado: 31200.41,
        resultadoPercentual: "+28.2%"
      },
      {
        nome: "Fundos Imobiliários",
        valor: 72508.36,
        percentual: 18.8,
        resultado: -2885.03,
        resultadoPercentual: "-3.8%"
      },
      {
        nome: "Ativos Internacionais",
        valor: 10881.16,
        percentual: 2.8,
        resultado: -228.50,
        resultadoPercentual: "-2.1%"
      },
      {
        nome: "Renda Fixa",
        valor: 161242.31,
        percentual: 41.7,
        resultado: 8536.14,
        resultadoPercentual: "+5.6%"
      }
    ]
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">McDusk Dashboard</h1>
      
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">Patrimônio Total</h2>
        <p className="text-3xl font-bold">{formatCurrency(portfolioData.total.valor)}</p>
        <p className={`text-lg ${portfolioData.total.resultado >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {portfolioData.total.resultado >= 0 ? '+' : ''}{formatCurrency(portfolioData.total.resultado)} ({portfolioData.total.percentual}%)
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {portfolioData.categorias.map((categoria, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4">
            <h3 className="font-semibold text-lg">{categoria.nome}</h3>
            <p className="text-2xl font-bold">{formatCurrency(categoria.valor)}</p>
            <p className="text-sm text-gray-500">{categoria.percentual}% do total</p>
            <p className={`text-sm ${categoria.resultado >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {categoria.resultadoPercentual} ({formatCurrency(categoria.resultado)})
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
