'use client';

import Link from 'next/link';
import { Droplet, Zap, Pill, ShoppingCart, TrendingUp } from 'lucide-react';

interface Product {
  name: string;
  brand: string;
  price: string;
  description: string;
  where: string;
}

export default function DicasPage() {
  const isotonicos: Product[] = [
    {
      name: 'Gatorade',
      brand: 'PepsiCo',
      price: 'R$ 3-5 (500ml)',
      description: 'Clássico e fácil de encontrar. Ótimo para iniciantes.',
      where: 'Supermercados, farmácias, lojas de conveniência',
    },
    {
      name: 'Powerade',
      brand: 'Coca-Cola',
      price: 'R$ 3-5 (500ml)',
      description: 'Similar ao Gatorade, boa variedade de sabores.',
      where: 'Supermercados, farmácias',
    },
    {
      name: 'Isotônico em Pó (Gatorade/Powerade)',
      brand: 'Diversos',
      price: 'R$ 15-25 (rende 10L)',
      description: 'Mais econômico para treinos. Você prepara em casa.',
      where: 'Supermercados, lojas de suplementos',
    },
    {
      name: 'Hydrade',
      brand: 'Probiótica',
      price: 'R$ 25-35 (400g em pó)',
      description: 'Específico para atletas, com eletrólitos balanceados.',
      where: 'Lojas de suplementos, online',
    },
    {
      name: 'Endurox R4',
      brand: 'Pacific Health',
      price: 'R$ 150-200 (2kg)',
      description: 'Premium, com carboidratos e proteínas para recuperação.',
      where: 'Lojas especializadas, online',
    },
  ];

  const carbogel: Product[] = [
    {
      name: 'Carb-Up Gel',
      brand: 'Probiótica',
      price: 'R$ 3-5 (unidade)',
      description: 'Nacional, bom custo-benefício. 30g de carboidrato.',
      where: 'Lojas de suplementos, farmácias',
    },
    {
      name: 'GU Energy Gel',
      brand: 'GU',
      price: 'R$ 8-12 (unidade)',
      description: 'Importado, textura leve, fácil digestão. 100 calorias.',
      where: 'Lojas especializadas, online',
    },
    {
      name: 'Maurten Gel 100',
      brand: 'Maurten',
      price: 'R$ 15-20 (unidade)',
      description: 'Premium, usado por atletas de elite. Tecnologia hydrogel.',
      where: 'Lojas especializadas, online',
    },
    {
      name: 'Honey Stinger',
      brand: 'Honey Stinger',
      price: 'R$ 10-15 (unidade)',
      description: 'À base de mel orgânico, sabor natural.',
      where: 'Lojas especializadas, online',
    },
    {
      name: 'Vöost Gel',
      brand: 'Vöost',
      price: 'R$ 4-6 (unidade)',
      description: 'Nacional, boa variedade de sabores.',
      where: 'Lojas de suplementos, online',
    },
  ];

  const capsulas: Product[] = [
    {
      name: 'Salt Stick Caps',
      brand: 'SaltStick',
      price: 'R$ 80-120 (100 cápsulas)',
      description: 'Referência no mercado. 215mg de sódio por cápsula.',
      where: 'Lojas especializadas, online',
    },
    {
      name: 'Thermotabs',
      brand: 'Thermotabs',
      price: 'R$ 40-60 (100 comprimidos)',
      description: 'Econômico, eficiente. 450mg de sódio por comprimido.',
      where: 'Farmácias, online',
    },
    {
      name: 'Endurolytes',
      brand: 'Hammer Nutrition',
      price: 'R$ 100-150 (120 cápsulas)',
      description: 'Fórmula completa com múltiplos eletrólitos.',
      where: 'Lojas especializadas, online',
    },
    {
      name: 'Eletrolit',
      brand: 'Probiótica',
      price: 'R$ 30-50 (60 cápsulas)',
      description: 'Nacional, boa opção custo-benefício.',
      where: 'Lojas de suplementos, farmácias',
    },
    {
      name: 'Base Salt',
      brand: 'Science in Sport',
      price: 'R$ 90-130 (100 cápsulas)',
      description: 'Fórmula balanceada, fácil digestão.',
      where: 'Lojas especializadas, online',
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent">
                Guia de Produtos
              </h1>
              <p className="text-gray-400 text-sm">Tudo sobre isotônicos, géis e cápsulas de sal</p>
            </div>
            <Link 
              href="/comunidade"
              className="text-gray-400 hover:text-orange-500 transition-colors"
            >
              ← Voltar
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-zinc-900 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-6">
            <Link 
              href="/comunidade"
              className="py-4 px-2 border-b-2 border-transparent text-gray-400 hover:text-gray-300 transition-colors"
            >
              Feed
            </Link>
            <button className="py-4 px-2 border-b-2 border-orange-500 text-orange-500 font-semibold">
              Dicas de Produtos
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Intro Section */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-200 mb-4">
            Por que usar suplementação esportiva?
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 text-gray-300">
            <div>
              <div className="text-3xl mb-2">💧</div>
              <h3 className="font-semibold mb-2">Hidratação</h3>
              <p className="text-sm text-gray-400">
                Isotônicos repõem líquidos e eletrólitos perdidos no suor, mantendo você hidratado.
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">⚡</div>
              <h3 className="font-semibold mb-2">Energia</h3>
              <p className="text-sm text-gray-400">
                Géis de carboidrato fornecem energia rápida durante exercícios prolongados.
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">🧂</div>
              <h3 className="font-semibold mb-2">Eletrólitos</h3>
              <p className="text-sm text-gray-400">
                Cápsulas de sal previnem câimbras e mantêm o equilíbrio eletrolítico.
              </p>
            </div>
          </div>
        </div>

        {/* Isotônicos Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl flex items-center justify-center">
              <Droplet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-200">Isotônicos</h2>
              <p className="text-gray-400 text-sm">Hidratação + Eletrólitos</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {isotonicos.map((product, index) => (
              <div 
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-blue-500 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-200">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.brand}</p>
                  </div>
                  <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">
                    {product.price}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-3">{product.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <ShoppingCart className="w-4 h-4" />
                  <span>{product.where}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carbogel Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-200">Géis de Carboidrato</h2>
              <p className="text-gray-400 text-sm">Energia rápida durante o exercício</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {carbogel.map((product, index) => (
              <div 
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-orange-500 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-200">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.brand}</p>
                  </div>
                  <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-3 py-1 rounded-full">
                    {product.price}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-3">{product.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <ShoppingCart className="w-4 h-4" />
                  <span>{product.where}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cápsulas Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-xl flex items-center justify-center">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-200">Cápsulas de Sal</h2>
              <p className="text-gray-400 text-sm">Previne câimbras e reposição de sódio</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capsulas.map((product, index) => (
              <div 
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-green-500 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-200">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.brand}</p>
                  </div>
                  <span className="bg-green-500/20 text-green-400 text-xs font-semibold px-3 py-1 rounded-full">
                    {product.price}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-3">{product.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <ShoppingCart className="w-4 h-4" />
                  <span>{product.where}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-orange-400/10 via-orange-500/10 to-orange-600/10 border border-orange-500/30 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6 text-orange-500" />
            <h2 className="text-xl font-bold text-gray-200">Dicas Importantes</h2>
          </div>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-orange-500 font-bold">1.</span>
              <span><strong>Teste antes da prova:</strong> Nunca use um produto novo no dia da competição. Teste tudo nos treinos!</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-500 font-bold">2.</span>
              <span><strong>Comece devagar:</strong> Se você é iniciante, comece com isotônicos prontos e géis mais baratos.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-500 font-bold">3.</span>
              <span><strong>Hidratação é chave:</strong> Sempre tome água junto com géis e cápsulas de sal.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-500 font-bold">4.</span>
              <span><strong>Economize comprando em lote:</strong> Produtos em pó e caixas com múltiplas unidades saem mais baratos.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-500 font-bold">5.</span>
              <span><strong>Onde comprar online:</strong> Netshoes, Centauro, Probiótica, Suplementos Brasil, Amazon.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
