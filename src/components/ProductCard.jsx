import React from 'react';
import { Button } from './Button';
import { Edit2, Trash2 } from 'lucide-react';

export function ProductCard({ 
  product, 
  onToggleActive, 
  onEdit,
  onDelete,
  isAdmin = false,
  onAdd,
  onRemove,
  isInCart = false
}) {
  return (
    <div className={`flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border transition-all hover:shadow-md
      ${!product.ativo && isAdmin ? 'opacity-60 bg-gray-50' : 'border-gray-100'}`}
    >
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 text-lg">{product.nome}</h3>
        {product.descricao && (
          <p className="text-gray-500 text-sm mt-1">{product.descricao}</p>
        )}
        <span className="inline-block mt-2 px-2.5 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
          {product.categoria}
        </span>
      </div>

      <div className="ml-4 flex items-center gap-3">
        {isAdmin ? (
          <div className="flex items-center gap-4">
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={product.ativo}
                onChange={() => onToggleActive(product.id)}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              <span className="ml-2 text-sm font-medium text-gray-900">
                {product.ativo ? 'Ativo' : 'Inativo'}
              </span>
            </label>
            <button onClick={() => onEdit(product)} className="text-gray-500 hover:text-blue-600 transition-colors p-1" title="Editar Produto">
              <Edit2 className="w-5 h-5" />
            </button>
            <button onClick={() => onDelete(product.id)} className="text-gray-500 hover:text-red-600 transition-colors p-1" title="Deletar Produto">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => isInCart ? onRemove(product.id) : onAdd(product.id)}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors border ${
              isInCart 
                ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' 
                : 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100'
            }`}
          >
            {isInCart ? 'Remover' : 'Adicionar'}
          </button>
        )}
      </div>
    </div>
  );
}
