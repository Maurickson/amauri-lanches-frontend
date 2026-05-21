import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { ProductCard } from '../components/ProductCard';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Settings, Save, Plus, X, ChefHat, BarChart3, LogOut, Copy, Check } from 'lucide-react';

export function AdminMenu() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { products, toggleProductActive, prices, updatePrices, createProduct, updateProduct, deleteProduct } = useOrder();
  const [localPrices, setLocalPrices] = React.useState(prices);
  
  const [editingProduct, setEditingProduct] = React.useState(null);
  const [formData, setFormData] = React.useState({ nome: '', categoria: '' });
  const [isFormVisible, setIsFormVisible] = React.useState(false);
  const [linkCopied, setLinkCopied] = React.useState(false);

  const handleCopyLink = async () => {
    try {
      const menuLink = `${window.location.origin}/menu`;
      await navigator.clipboard.writeText(menuLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Falha ao copiar link:', err);
      alert('Não foi possível copiar o link.');
    }
  };

  const handlePriceChange = (size, value) => {
    setLocalPrices({ ...localPrices, [size]: value });
  };

  const handleSavePrices = async () => {
    await updatePrices(localPrices);
    alert('Preços atualizados com sucesso!');
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setFormData({ nome: product.nome, categoria: product.categoria });
    setIsFormVisible(true);
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm("Deseja realmente remover este produto? (Ele sairá da vitrine)")) {
      const success = await deleteProduct(id);
      if (success) alert("Produto removido com sucesso.");
    }
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setFormData({ nome: '', categoria: '' });
    setIsFormVisible(false);
  };

  const handleSaveProduct = async () => {
    if (!formData.nome || !formData.categoria) {
      alert("Preencha o nome e a categoria do produto.");
      return;
    }

    if (editingProduct) {
      const success = await updateProduct(editingProduct.id, formData);
      if (success) {
        alert("Produto atualizado!");
        handleCancelEdit();
      }
    } else {
      const success = await createProduct(formData);
      if (success) {
        alert("Produto criado!");
        handleCancelEdit();
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Settings className="w-8 h-8 text-orange-600" />
          Gestão do Cardápio
        </h1>
        <div className="flex items-center gap-3">
          <Button 
            variant="custom" 
            onClick={handleCopyLink} 
            className={`gap-2 whitespace-nowrap text-white border-0 transition-colors ${linkCopied ? 'bg-green-500 hover:bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {linkCopied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            {linkCopied ? 'Copiado!' : 'Copiar Link'}
          </Button>

          <Button variant="custom" onClick={() => navigate('/historico')} className="gap-2 bg-green-600 hover:bg-green-700 text-white ml-2">
            <BarChart3 className="w-5 h-5" />
            Relatórios
          </Button>
          <Button variant="custom" onClick={() => navigate('/cozinha')} className="gap-2 bg-gray-800 hover:bg-gray-900 text-white">
            <ChefHat className="w-5 h-5" />
            Cozinha
          </Button>
          <Button variant="custom" onClick={logout} className="gap-2 bg-red-600 hover:bg-red-700 text-white border-0 ml-4">
            <LogOut className="w-5 h-5" />
            Sair
          </Button>
        </div>
      </div>

      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Valores  Quentinhas</h2>
        <div className="flex items-end gap-4">
          <div className="w-1/3">
            <Input 
              label="Tamanho P (R$)"
              type="number"
              step="0.10"
              value={localPrices.P}
              onChange={(e) => handlePriceChange('P', e.target.value)}
            />
          </div>
          <div className="w-1/3">
            <Input 
              label="Tamanho G (R$)"
              type="number"
              step="0.10"
              value={localPrices.G}
              onChange={(e) => handlePriceChange('G', e.target.value)}
            />
          </div>
          <div className="w-1/3">
            <Button onClick={handleSavePrices} className="w-full gap-2 h-[42px]">
              <Save className="w-4 h-4" />
              Salvar Preços
            </Button>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Itens do Cardápio</h2>
        {!isFormVisible && (
          <Button onClick={() => setIsFormVisible(true)} className="gap-2 bg-green-600 hover:bg-green-700">
            <Plus className="w-4 h-4" />
            Adicionar Produto
          </Button>
        )}
      </section>

      {isFormVisible && (
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            {editingProduct ? 'Editar Produto' : 'Novo Produto'}
          </h2>
          <div className="flex items-end gap-4">
            <div className="w-2/5">
              <Input 
                label="Nome do Produto"
                type="text"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                placeholder="Ex: Frango Frito"
              />
            </div>
            <div className="w-2/5">
              <Input 
                label="Categoria"
                type="text"
                value={formData.categoria}
                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                placeholder="Ex: Carne"
              />
            </div>
            <div className="flex gap-2 w-1/5">
              <Button onClick={handleSaveProduct} className="flex-1 gap-2">
                <Save className="w-4 h-4" />
                Salvar
              </Button>
              <button 
                onClick={handleCancelEdit} 
                className="px-4 py-2 text-gray-500 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                title="Cancelar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              isAdmin={true}
              onToggleActive={toggleProductActive}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
