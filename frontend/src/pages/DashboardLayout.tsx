import { Outlet, useLocation } from "react-router-dom";
import SideBar from "../components/SideBar";
import "../styles/DashboardLayout.css";
import { useEffect, useState } from "react";

interface DashboardLayoutProps {

    logout: () => Promise<void>;
    user: any;
    admin: boolean;
    manager: boolean;
    receptionist: boolean;
    technican: boolean;
    countAcceptedOrders: number;
    countInProgressOrders: number;
    countCompletedOrders: number;
    countAllOrders: number;
    countAllMaterials: number;
    countAllAdmins: number;
    countAllReceptionist: number;
    countAllManagers: number;
    countAllTechnician: number;
    countAllEmployees: number;
    countAllSoftDeleted: number;
    countAllClosedOrders: number;
    countAllFiredEmployees: number;
    countDeletedMaterials: number;
}


function DashboardLayout(props: DashboardLayoutProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

        useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);
    return (
        <div className="sideBar-stylization">
            <SideBar {...props} />
            
            <div className="dashboard-content">

             
                <button
                    type="button"
                    className="mobile-menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕ Close" : "☰ Menu"}
                </button>

               
                {menuOpen && (
                    <button
                        type="button"
                        className="mobile-menu-backdrop"
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close navigation menu"
                    />
                )}

                <Outlet />

            </div>
        </div>
    );
}
export default DashboardLayout;