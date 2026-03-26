import { createBrowserRouter , Navigate}  from "react-router-dom";
import { PrivateRoute } from "../src/Admin/components/PrivateRoute"; 
import Layout from "../src/layout";
import Home from "../src/views/Home/home";
import About from "../src/views/Home/AboutPage";
import Mission from "../src/views/Home/MissionPage";
import GovernancePage from "../src/views/Home/GovernancePage";
import CareersPage from "../src/views/carriere/CareersPage";
import ParticularsPage from "../src/views/produit/ParticularsPage";
import EnterprisesPage from "../src/views/produit/EnterprisesPage";
import CardsPage from "../src/views/produit/CardsPage";
import ContactPage from "../src/views/Contact/contact";
import Actualite from "../src/views/Actualite/Actualite";
import DetailActualite from "../src/views/Actualite/DetailActualite";
import WebBanking from "../src/views/Auth/WebBanking";
import WebBankingInfo from "../src/views/Services/WebBankingInfo";
import MobileBanking from "../src/views/Services/MobileBanking";
import TransfersPage from "../src/views/Services/TransfersPage";
import BecomeClient from "../src/views/Services/DevenirClient";
import FaqSection from "../src/views/Home/FaqSection";
import AdminLayout from "../src/Admin/layout/layout";
import PackagesPage from "../src/views/produit/PackagesPage";
import Reclamations from "../src/views/Services/Reclamations";
import ReclamationForm from "../src/views/Services/ReclamationForm";
import Maintenance from "../src/views/errors/Maintenance";
import OnligneCompte from "../src/views/Services/CompteOnline";
import AgenciesPage from "../src/views/Contact/AgenciesPage";
import AdminHome from "../src/Admin/views/home";
import AdminArticle from "../src/Admin/views/Articles";
import AddArticle from "../src/Admin/views/Articles/create";
import DetailArticle from "../src/Admin/views/Articles/detail";
import AdminPublicite from "../src/Admin/views/pub";
import AddPublicite from "../src/Admin/views/pub/create";
import DetailPublicite from "../src/Admin/views/pub/detail";
import AdminFAQ from "../src/Admin/views/faq";
import AddFaq from "../src/Admin/views/faq/create";
import DetailFaq from "../src/Admin/views/faq/details";
import AdminSlides from "../src/Admin/views/Banniere";
import AddBanniere from "../src/Admin/views/Banniere/create";
import AdminPartnerCategory from "../src/Admin/views/partenaire/categorie";
import AdminPartner from "../src/Admin/views/partenaire/listepartenaire";
import AddPartnerCategory from "../src/Admin/views/partenaire/categorie/create";
import AdminGouvernance from "../src/Admin/views/gouvernance";
import AddGouvernance from "../src/Admin/views/gouvernance/create";
import AdminAgence from "../src/Admin/views/agence";
import AddAgence from "../src/Admin/views/agence/create";
import AdminCarriere from "../src/Admin/views/carriere";
import AddCarriere from "../src/Admin/views/carriere/create";
import DetailCarriere from "../src/views/carriere/details";
import Addpartenaire from "../src/Admin/views/partenaire/listepartenaire/create";
import AdminCarte from "../src/Admin/views/carte";
import AddCarte from "../src/Admin/views/carte/create";
import AdminProduits from "../src/Admin/views/produit";
import AddProduit from "../src/Admin/views/produit/create";
import DetailProduit from "../src/Admin/views/produit/details";
import UpdateProduit from "../src/Admin/views/produit/update";
import AdminPacks from "../src/Admin/views/pack";
import AddPack from "../src/Admin/views/pack/create";
import UpdatePack from "../src/Admin/views/pack/update";
import DetailPack from "../src/Admin/views/pack/detail";
import DetailCarte from "../src/Admin/views/carte/details";
import DetailCategoriePartenaire from "../src/Admin/views/partenaire/categorie/detail";
import DetailPartenaire from "../src/Admin/views/partenaire/listepartenaire/detail";
import AdminDetailCarriere from "../src/Admin/views/carriere/detail";
import DetailGouvernance from "../src/Admin/views/gouvernance/details";
import DetailBanner from "../src/Admin/views/Banniere/details";
import UpdateBanniere from "../src/Admin/views/Banniere/update";
import UpdateFaq from "../src/Admin/views/faq/update";
import UpdatePublicite from "../src/Admin/views/pub/update";
import UpdateArticle from "../src/Admin/views/Articles/update";
import UpdateGouvernance from "../src/Admin/views/gouvernance/update";
import UpdateCarriere from "../src/Admin/views/carriere/update";
import UpdatePartnerCategory from "../src/Admin/views/partenaire/categorie/update";
import UpdatePartenaire from "../src/Admin/views/partenaire/listepartenaire/update";
import UpdateCarte from "../src/Admin/views/carte/update";
import UpdateAgence from "../src/Admin/views/agence/update";
import DetailAgence from "../src/Admin/views/agence/details";
import AdminNewsletter from "../src/Admin/views/newsletter";
import AdminLogin from "../src/Admin/views/auth";
import AdminProfile from "../src/Admin/views/profil";

const router = createBrowserRouter([

   //route vues public 
 {
    path :"/",
    element :<Layout/>,
    children:[
      {index: true ,element: <Home/>},
      {path: "about", element :<About/>},
      {path: "mission",element :<Mission/>},
      {path: "governance",element :<GovernancePage/>},
  
      {
         path: "carriers",
         element :<CareersPage/> 
      },
      {
         path:"carriere/detail/:id",element:<DetailCarriere/>
      },
      {
         path: "produits/particuliers",
         element :<ParticularsPage/>   
      },
      {
         path: "produits/entreprises",
         element :<EnterprisesPage/>   
      },
      {
         path: "produits/cartes",
         element :<CardsPage/>
      },
      {
         path: "contact",
         element :<ContactPage/>
      },
      {path: "actualite", element :<Actualite/>},
      {path: "actualites/:id", element :<DetailActualite/> },
      { path: "login-particulier", element: <WebBanking /> },
      { path: "login-entreprise", element: <WebBanking /> },
      {
         path:"web-banking",
         element: <WebBankingInfo />
      },
      {
         path:"mobile-banking",
         element: <MobileBanking />
      },
      {
         path:"transferts",
         element: <TransfersPage />
      },
      {
         path:"devenir-client",
         element: <BecomeClient />
      },{
         path:"faq",
         element:<FaqSection/>
      },
      {
         path:"packages",
         element:<PackagesPage/>
      },
      {
         path:"reclamations",
         element:<Reclamations/>
      },{
         path:"reclamations/formulaire",
         element:<ReclamationForm/>
      }
      ,{
         path:"*",
         element:<Maintenance/>
      }
      ,{
         path:"pre-ouverture",
         element:<OnligneCompte/>
      },{
         path:"agences",
         element:<AgenciesPage/>
      }
    ]
 },

  // --- ROUTE DE CONNEXION ADMIN ---
   {
      path: "/admin/login",
      element: <AdminLogin />
   },

// --- VUES ADMINISTRATEUR PROTÉGÉES ---
  {
    path: "/admin",
    element: (
      <PrivateRoute>
        <AdminLayout />
      </PrivateRoute>
    ),
    children: [
      {
         index: true ,
         element: <AdminHome/>
      },

      // Actualités
      { path: "actualites", element: <AdminArticle /> },
      { path: "actualite/ajouter", element: <AddArticle /> },
      { path: "actualite/detail/:id", element: <DetailArticle /> },
      { path: "actualite/modifier/:id", element: <UpdateArticle /> },

      // Publicité
      { path: "publicites", element: <AdminPublicite /> },
      { path: "publicite/ajouter", element: <AddPublicite /> },
      { path: "publicite/detail/:id", element: <DetailPublicite /> },
      { path: "publicite/modifier/:id", element: <UpdatePublicite /> },

      // FAQ
      { path: "faq", element: <AdminFAQ /> },
      { path: "faq/ajouter", element: <AddFaq /> },
      { path: "faq/detail/:id", element: <DetailFaq /> },
      { path: "faq/modifier/:id", element: <UpdateFaq /> },

      // Bannière
      { path: "bannieres", element: <AdminSlides /> },
      { path: "banniere/ajouter", element: <AddBanniere /> },
      { path: "banniere/detail/:id", element: <DetailBanner /> },
      { path: "banniere/modifier/:id", element: <UpdateBanniere /> },

      // Partenaire
      { path: "categorie_partenaire", element: <AdminPartnerCategory /> },
      { path: "categorie_partenaire/ajouter", element: <AddPartnerCategory /> },
      { path: "categorie_partenaire/detail/:id", element: <DetailCategoriePartenaire /> },
      { path: "categorie_partenaire/modifier/:id", element: <UpdatePartnerCategory /> },

      { path: "partenaires", element: <AdminPartner /> },
      { path: "partenaire/ajouter", element: <Addpartenaire /> },
      { path: "partenaire/detail/:id", element: <DetailPartenaire /> },
      { path: "partenaire/modifier/:id", element: <UpdatePartenaire /> },

      // Gouvernance 
      { path: "gouvernance", element: <AdminGouvernance /> },
      { path: "gouvernance/ajouter", element: <AddGouvernance /> },
      { path: "gouvernance/detail/:id", element: <DetailGouvernance /> },
      { path: "gouvernance/modifier/:id", element: <UpdateGouvernance /> },

      // Agence 
      { path: "agences", element: <AdminAgence /> },
      { path: "agence/ajouter", element: <AddAgence /> },
      { path: "agence/detail/:id", element: <DetailAgence /> },
      { path: "agence/modifier/:id", element: <UpdateAgence /> },

      // Carrière
      { path: "carrieres", element: <AdminCarriere /> },
      { path: "carriere/ajouter", element: <AddCarriere /> },
      { path: "carriere/detail/:id", element: <AdminDetailCarriere /> },
      { path: "carriere/modifier/:id", element: <UpdateCarriere /> },

      // Carte
      { path: "cartes", element: <AdminCarte /> },
      { path: "carte/ajouter", element: <AddCarte /> },
      { path: "carte/detail/:id", element: <DetailCarte /> },
      { path: "carte/modifier/:id", element: <UpdateCarte /> },

      // Produit
      { path: "produits", element: <AdminProduits /> },
      { path: "produit/ajouter", element: <AddProduit /> },
      { path: "produit/detail/:id", element: <DetailProduit /> },
      { path: "produit/modifier/:id", element: <UpdateProduit /> },

      // Pack
      { path: "packs", element: <AdminPacks /> },
      { path: "pack/ajouter", element: <AddPack /> },
      { path: "pack/detail/:id", element: <DetailPack /> },
      { path: "pack/modifier/:id", element: <UpdatePack /> },

      { path: "newsletter", element: <AdminNewsletter /> },

      //profil
      { path: "profil", element: <AdminProfile /> },

      
      // Fallback Admin
      { path: "*", element: <Navigate to="/admin" replace /> },
    ]
  }
 

 
]);

export default router;