import { useCallback, useEffect, useState } from 'react';
import { AdminNavbar } from '../components/admin/AdminNavbar';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { CustomerManagement } from '../components/admin/CustomerManagement';
import { DashboardOverview } from '../components/admin/DashboardOverview';
import { InventoryManagement } from '../components/admin/InventoryManagement';
import { OrderManagement } from '../components/admin/OrderManagement';
import { ProductManagement } from '../components/admin/ProductManagement';
import { Seo } from '../components/common/Seo';
import { useAuth } from '../context/AuthContext';
import {
  adminCreateCategoryApi,
  adminCreateProductApi,
  adminDeleteProductApi,
  adminFetchCategoriesApi,
  adminFetchCustomersApi,
  adminFetchDashboardApi,
  adminFetchOrdersApi,
  adminFetchProductsApi,
  adminUpdateOrderStatusApi,
  adminUpdateProductApi,
  adminUpdateStockApi,
} from '../services/api';

export function AdminPage() {
  const { user, logout } = useAuth();

  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);

  const loadAllAdminData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [dash, prods, cats, ords, custs] = await Promise.all([
        adminFetchDashboardApi(),
        adminFetchProductsApi(),
        adminFetchCategoriesApi(),
        adminFetchOrdersApi(),
        adminFetchCustomersApi(),
      ]);
      setDashboard(dash);
      setProducts(prods);
      setCategories(cats);
      setOrders(ords);
      setCustomers(custs);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadAllAdminData();
  }, [loadAllAdminData]);

  const handleCreateProduct = async (payload) => {
    await adminCreateProductApi(payload);
    await loadAllAdminData();
  };

  const handleUpdateProduct = async (id, payload) => {
    await adminUpdateProductApi(id, payload);
    await loadAllAdminData();
  };

  const handleDeleteProduct = async (id, hard = false) => {
    await adminDeleteProductApi(id, hard);
    await loadAllAdminData();
  };

  const handleUpdateStock = async (id, stock) => {
    await adminUpdateStockApi(id, stock);
    await loadAllAdminData();
  };

  const handleCreateCategory = async (payload) => {
    await adminCreateCategoryApi(payload);
    await loadAllAdminData();
  };

  const handleUpdateOrderStatus = async (orderId, orderStatus) => {
    await adminUpdateOrderStatusApi(orderId, orderStatus);
    await loadAllAdminData();
  };

  return (
    <div className="flex min-h-screen bg-[#080808] text-[#F2EBDD]">
      <Seo
        title="Admin Dashboard | RICHKIDD Perfumes"
        description="Protected RICHKIDD Perfumes executive administration dashboard."
        canonicalPath="/admin"
        noIndex
      />
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        lowStockCount={(dashboard?.lowStockCount || 0) + (dashboard?.outOfStockCount || 0)}
        pendingOrders={dashboard?.pendingOrders || 0}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminNavbar
          activeTab={activeTab}
          adminEmail={user?.email}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onRefresh={loadAllAdminData}
          refreshing={refreshing}
          onLogout={logout}
        />

        <main className="flex-1 p-5 sm:p-8 lg:p-10">
          {activeTab === 'overview' && (
            <DashboardOverview
              dashboard={dashboard}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'products' && (
            <ProductManagement
              products={products}
              categories={categories}
              onCreateProduct={handleCreateProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              onCreateCategory={handleCreateCategory}
            />
          )}

          {activeTab === 'inventory' && (
            <InventoryManagement
              products={products}
              onUpdateStock={handleUpdateStock}
            />
          )}

          {activeTab === 'orders' && (
            <OrderManagement
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
            />
          )}

          {activeTab === 'customers' && (
            <CustomerManagement customers={customers} />
          )}
        </main>
      </div>
    </div>
  );
}
