import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AccountInfomation from "./pages/Account-Information";
import CreateEmplyee from "./pages/Create-Employee";
import VerifyFailed from "./pages/Verify-Failed";
import ResendEmail from "./pages/Resend-Email";
import ForgotPassword from "./pages/Forgot-Password";
import ResetPassword from "./pages/Reset-Password";
import CreateOrder from "./pages/Create-Order";
import AllOrders from "./pages/All-Orders";
import AcceptedOrders from "./pages/Accepted-Orders";
import InProgressOrders from "./pages/In-Progress-Orders";
import CompletedOrders from "./pages/Completed-Orders";
import AddMaterial from "./pages/Add-Material";
import AllMaterials from "./pages/All-Materials";
import MaterialDetails from "./pages/Material-Details";
import UpdateMaterial from "./pages/Update-Material";
import OrderDetails from "./pages/Order-Details";
import AllEmplyees from "./pages/All-Employees";
import EmployeeInformation from "./pages/Employee-Information";
import ChangeEmployeeData from "./pages/Change-Employee-Data";
import CompletedOrder from "./pages/Complete-Order";
import AllSoftDelted from "./pages/All-Soft-Deleted";
import MaterialDelivery from "./pages/Material-Delivery";
import DeliveryDetails from "./pages/Delivery-Details";
import ClosedOrders from "./pages/Closed-Orders";
import TerminatedEmploees from "./pages/Terminated-Employees";
import AllDeletedMaterials from "./pages/All-Deleted-Materials";
import Conversation from "./pages/Conversation";


function App() {
 

  return (
  
    <BrowserRouter>
     <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard/>} />
      <Route path="/account-information" element={<AccountInfomation/>} />
      <Route path="/dashboard/create-employee" element={<CreateEmplyee/>} />
      <Route path="/verify-failed" element={<VerifyFailed/>} />
      <Route path="/resend-email" element={<ResendEmail/>} />
      <Route path="/forgot-password" element={<ForgotPassword/>} />
      <Route path="/reset-password" element={<ResetPassword/>} />
      <Route path="/dashboard/create-order" element={<CreateOrder/>} />
      <Route path="/dashboard/all-orders" element={<AllOrders/>} />
      <Route path="/dashboard/accepted-orders" element={<AcceptedOrders/>} />
      <Route path="/dashboard/in-progress-orders" element={<InProgressOrders/>} />
      <Route path="/dashboard/completed-orders" element={<CompletedOrders/>} />
      <Route path="/dashboard/add-material" element={<AddMaterial/>} />
      <Route path="/dashboard/all-materials" element={<AllMaterials/>} />
      <Route path="/dashboard/all-materials/details/:id" element={<MaterialDetails/>} />
      <Route path="/dashboard/all-materials/update-material/:id" element={<UpdateMaterial/>} />
      <Route path="/dashboard/order-details/:id" element={<OrderDetails/>} />
      <Route path="/dashboard/all-employees" element={<AllEmplyees/>} />
      <Route path="/dashboard/all-employees/get-employee/:id" element={<EmployeeInformation/>} />
      <Route path="/dashboard/all-employees/update-employee/:id" element={<ChangeEmployeeData/>} />
      <Route path="/dashboard/in-progress-orders/complete-order/:id" element={<CompletedOrder/>} />
      <Route path="/dashboard/all-deleted" element={<AllSoftDelted/>} />
      <Route path="/dashboard/all-materials/delivery-material/:id" element={<MaterialDelivery/>} />
      <Route path="/dashboard/delivery-details/:id" element={<DeliveryDetails/>} />
      <Route path="/dashboard/closed-orders" element={<ClosedOrders/>} />
      <Route path="/dashboard/terminated-employees" element={<TerminatedEmploees/>} />
      <Route path="/dashboard/deleted-materials" element={<AllDeletedMaterials/>} />
      <Route path="/dashboard/all-employees/conversation/:id" element={<Conversation/>} />

     </Routes>
    </BrowserRouter>
  )
}

export default App
