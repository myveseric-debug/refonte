import { Link } from "react-router-dom";

function Maintenance() {

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        
            {/* Contenu de la page */}
            <div className="flex flex-col w-full justify-center items-center h-full pt-16 px-6">
                <img src="/svg.png" className="w-50 md:w-100 animate-pulse" alt="" />
                <span className="text-center font-bold text-2xl text-[#2a893d] animate__animated animate__fadeInUp">
                La page demandée est momentanément indisponible.
                </span>

                <span className='text-sm font-medium text-gray-500 text-center'>
                Nos équipes sont mobilisées pour résoudre la situation dans les plus brefs délais.
                </span>

                <Link to="/">
                    <button className="mt-14 bg-[#2a893d] text-white cursor-pointer py-2 px-4 rounded-md hover:bg-[#1a6b2d]  transition-colors duration-300">
                        Retour à l'accueil
                    </button>
                </Link>
            </div>
        
    </main>
    
  )
}

export default Maintenance;