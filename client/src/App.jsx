import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/user/Home.jsx";
import SignUp from "./pages/user/SignUp.jsx";
import SignIn from "./pages/user/SignIn.jsx";
import Vehicles from "./pages/user/Vehicles.jsx";
import Profile from "./pages/user/Profile.jsx";
import With_nav from "./components/Layout/WithNav.jsx";
import PrivateRoute, { PrivateSignin } from "./components/PrivateRoute.jsx";

import AdminPrivateRoutes from "./components/AdminPrivateRoutes.jsx";
import Layout from "./pages/admin/layouts/Layout.jsx";
import AdminDashNew from "./pages/admin/dashboard/AdminDashNew.jsx";
import EditProductComponent from "./pages/admin/components/EditProductComponent.jsx";
import AddProductModal from "./pages/admin/components/AddProductModal.jsx";

import VendorPrivateRoute from "./components/VendorPrivateRoute.jsx";
import VendorDashboard from "./pages/vendor/Dashboard/VendorDashboard.jsx";
import VendorEditProductComponent from "./pages/vendor/Components/VendorEditProductComponent.jsx";
import VendorDeleteVehicleModal from "./pages/vendor/Components/VendorDeleteVehicleModal.jsx";
import VendorAddProductModal from "./pages/vendor/Components/VendorAddVehilceModal.jsx";
import VendorSignin from "./pages/vendor/pages/VendorSignin.jsx";
import VendorSignup from "./pages/vendor/pages/VendorSignup.jsx";

import Enterprise from "./pages/user/Enterprise.jsx";
import Contact from "./pages/user/Contact.jsx";
import VehicleDetails from "./pages/user/VehicleDetails.jsx";
import Orders from "./pages/user/Orders.jsx";
import AvailableVehicles from "./pages/user/AvailableVehiclesAfterSearch.jsx";
import CheckoutPage from "./pages/user/CheckoutPage.jsx";
import Razorpay from "./pages/user/Razorpay.jsx";
import AllVehiclesofSameModel from "./pages/user/AllVehiclesofSameModel.jsx";
import CarNotFound from "./pages/user/CarNotFound.jsx";

function App() {
  const isAdminLoggedIn = true;
  const isVendorLoggedIn = true;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<CarNotFound />} />

        {/* Navbar Pages */}
        <Route element={<With_nav />}>
          <Route path="/" element={<Home />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/enterprise" element={<Enterprise />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Signin / Signup */}
        <Route element={<PrivateSignin />}>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/vendorSignin" element={<VendorSignin />} />
          <Route path="/vendorSignup" element={<VendorSignup />} />
        </Route>

        {/* User Private Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/profile/*" element={<Profile />} />
          <Route path="/allVariants" element={<AllVehiclesofSameModel />} />
          <Route path="/vehicleDetails" element={<VehicleDetails />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/availableVehicles" element={<AvailableVehicles />} />
          <Route path="/checkoutPage" element={<CheckoutPage />} />
          <Route path="/razorpay" element={<Razorpay />} />
        </Route>

        {/* Vendor Private Routes */}
        <Route element={<VendorPrivateRoute isAuthenticated={isVendorLoggedIn} />}>
          <Route path="/vendorDashboard/*" element={<VendorDashboard />} />
          <Route path="/vendorDashboard/vendorEditProductComponent" element={<VendorEditProductComponent />} />
          <Route path="/vendorDashboard/vendorDeleteVehicleModal" element={<VendorDeleteVehicleModal />} />
          <Route path="/vendorDashboard/vendorAddProduct" element={<VendorAddProductModal />} />
        </Route>

        {/* Admin Private Routes */}
        <Route element={<AdminPrivateRoutes isAuthenticated={isAdminLoggedIn} />}>
          <Route element={<Layout />}>
            <Route path="/adminDashboard/*" element={<AdminDashNew />} />
            <Route path="/adminDashboard/editProducts" element={<EditProductComponent />} />
            <Route path="/adminDashboard/addProducts" element={<AddProductModal />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
