import axios, { AxiosResponse } from "axios";

// ✅ Base API URL
const API_URL = import.meta.env.VITE_API_SERVICES as string;
console.log(API_URL)

// ✅ Utility
const getCurrentYear = (): number => new Date().getFullYear();

const getAuthHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

// ✅ Interfaces for commonly used entities
export interface User {
  _id?: string;
  email: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  position?: string;
  role?: string;
  customerId?: string;
  token?: string;
  
}

export interface ZapLink {
  _id?: string;
  uniqueId?: string;
  customerId?: string;
  documents?: Array<{ name: string; url?: string; status?: string }>;
}

export interface Product {
 _id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  stock: number;
  status?: string;
  imageUrl?: string;
}

export interface Order{
  _id: string;
  shopName: string;
  shopId: string;
  customerId: string;
  emailId: string;
  mobileNumber: string;
  address: string;
  state: string;
  zipCode: string;
  status: string;
  products: Product[];
  createdAt: string;
  updatedAt: string;
}
// ✅ ------------------- AUTH APIs ------------------- ✅

export const loginUser = async (
  payload: Pick<User, "email" | "password">
): Promise<{ user: User; token: string; msg?: string }> => {
  const response: AxiosResponse = await axios.post(`${API_URL}/auth/login`, payload);
  return response.data;
};

export const registerUser = async (formDataObj: Record<string, any>): Promise<any> => {
  const formData = new FormData();
  Object.keys(formDataObj).forEach((key) => {
    if (formDataObj[key] !== null && formDataObj[key] !== undefined) {
      formData.append(key, formDataObj[key]);
    }
  });

  const response: AxiosResponse = await axios.post(`${API_URL}/auth/register`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

// ✅ ------------------- USERS ------------------- ✅

export const getStandardUsers = async (): Promise<User[]> => {
  const response = await axios.get(`${API_URL}/auth/users`);
  return response.data.users;
};

export const getUserById = async (id: string): Promise<User> => {
  const response = await axios.get(`${API_URL}/auth/get/${id}`);
  return response.data;
};

export const updateUser = async (id: string, formDataObj: Record<string, any>): Promise<User> => {
  const formData = new FormData();
  Object.keys(formDataObj).forEach((key) => {
    if (formDataObj[key] !== null && formDataObj[key] !== undefined) {
      formData.append(key, formDataObj[key]);
    }
  });

  const response = await axios.put(`${API_URL}/auth/users/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const fetchUsers = async (): Promise<User[]> => {
  const response = await axios.get(`${API_URL}/users/all`, getAuthHeaders());
  return response.data;
};

export const createUser = async (data: Record<string, any>): Promise<User> => {
  const response = await axios.post(`${API_URL}/users/register`, data, getAuthHeaders());
  return response.data;
};

export const editUser = async (userId: string, data: Record<string, any>): Promise<User> => {
  const response = await axios.put(`${API_URL}/users/edit/${userId}`, data, getAuthHeaders());
  return response.data;
};

export const suspendUser = async (userId: string): Promise<any> => {
  const response = await axios.put(`${API_URL}/users/suspend/${userId}`, {}, getAuthHeaders());
  return response.data;
};

export const ActiveUser = async (userId: string): Promise<any> => {
  const response = await axios.put(`${API_URL}/users/activate/${userId}`, {}, getAuthHeaders());
  return response.data;
};

export const deleteUser = async (userId: string): Promise<any> => {
  const response = await axios.delete(`${API_URL}/auth/users/${userId}`);
  return response.data;
};

export const assignUserRole = async (userId: string, role: string): Promise<any> => {
  const response = await axios.put(`${API_URL}/users/assign-role/${userId}`, { role }, getAuthHeaders());
  return response.data;
};

// ✅ ------------------- ZAP LINK APIs ------------------- ✅

export const createZapLink = async (data: Record<string, any>): Promise<ZapLink> => {
  const response = await axios.post(`${API_URL}/zaplink/create`, data, getAuthHeaders());
  return response.data;
};

export const getZapLinksByCustomerId = async (customerId: string): Promise<ZapLink[]> => {
  const response = await axios.get(`${API_URL}/zaplink/by-customer/${customerId}`);
  return response.data;
};

export const getZapLinksByAdmin = async (): Promise<ZapLink[]> => {
  const response = await axios.get(`${API_URL}/zaplink/my-zaplinks`, getAuthHeaders());
  return response.data;
};

export const getAllZapLinks = async (): Promise<ZapLink[]> => {
  const response = await axios.get(`${API_URL}/zaplink/allzaplink`);
  return response.data;
};

export const getZapLink = async (uniqueId: string): Promise<ZapLink> => {
  const response = await axios.get(`${API_URL}/zaplink/${uniqueId}`);
  return response.data;
};

export const deleteZapLinkById = async (zapLinkId: string): Promise<any> => {
  const response = await axios.delete(`${API_URL}/zaplink/${zapLinkId}`);
  return response.data;
};

export const approveDocument = async (zapLinkId: string, docIndex: number): Promise<any> => {
  const response = await axios.post(`${API_URL}/zaplink/${zapLinkId}/documents/${docIndex}/approve`, {});
  return response.data;
};

export const rejectDocument = async (zapLinkId: string, docIndex: number, reason: string): Promise<any> => {
  const response = await axios.post(
    `${API_URL}/zaplink/${zapLinkId}/documents/${docIndex}/reject`,
    { reason },
    { headers: { "Content-Type": "application/json" } }
  );
  return response.data;
};

// ✅ ------------------- PRODUCTS ------------------- ✅

export const GetAllProducta = async (): Promise<Product[]> => {
  const response = await axios.get(`${API_URL}/products/product`);
  return response.data.products;
};

export const CreateProduct = async (data: Record<string, any>): Promise<Product> => {
  const response = await axios.post(`${API_URL}/products/addproduct`, data);
  return response.data;
};

export const deleteProduct = async (productId: string): Promise<any> => {
  const response = await axios.delete(`${API_URL}/products/${productId}`);
  return response.data;
};

// ✅ ------------------- DASHBOARD DATA ------------------- ✅

export const getSalesByRegion = async (year = getCurrentYear()): Promise<any[]> => {
  const response = await axios.get(`${API_URL}/dashboard/sales/by-region`, { params: { year } });
  return response.data.salesByRegion || [];
};

export const getMonthlySales = async (year = getCurrentYear()): Promise<any[]> => {
  const response = await axios.get(`${API_URL}/dashboard/sales/monthly`, { params: { year } });
  return response.data.sales || [];
};

export const getEmployeeSalesByState = async (state: string, year = getCurrentYear()): Promise<any[]> => {
  const response = await axios.get(`${API_URL}/dashboard/sales/by-employee`, {
    params: { state, year },
  });
  return response.data.employeeSales || [];
};

export const getUsersLoginInfo = async (): Promise<any[]> => {
  const response = await axios.get(`${API_URL}/auth/login-history`);
  return response.data.users || [];
};



export const GetAllOrderData = async (): Promise<Order[]> => {
  const response = await axios.get(`${API_URL}/orders`);
  return response.data.orders;
};