import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeftIcon, ExclamationTriangleIcon } from '../ui/Icons';

declare global {
  interface Window {
    google: any;
    initMap?: () => void;
  }
}

// Função para carregar o script do Google Maps dinamicamente
const loadGoogleMapsScript = (apiKey: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (window.google && window.google.maps) {
      resolve();
      return;
    }
    const scriptId = 'google-maps-script';
    if (document.getElementById(scriptId)) {
      // O script já está sendo carregado, mas pode não ter terminado
      // Podemos adicionar um listener ao script existente
       const existingScript = document.getElementById(scriptId) as HTMLScriptElement;
       existingScript.addEventListener('load', () => resolve());
       existingScript.addEventListener('error', (e) => reject(e));
       return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,maps`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = (e) => reject(e);
    document.head.appendChild(script);
  });
};

interface HelpMapPageProps {
  onBack: () => void;
}

const HelpMapPage: React.FC<HelpMapPageProps> = ({ onBack }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'denied' | 'error'>('loading');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        await loadGoogleMapsScript(process.env.MAPS_API_KEY as string);

        if (!navigator.geolocation) {
          setStatus('error');
          console.error("Geolocalização não é suportada por este navegador.");
          return;
        }

        navigator.geolocation.getCurrentPosition(
          (position) => {
            setUserLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            });
            setStatus('success');
          },
          (error) => {
            if (error.code === error.PERMISSION_DENIED) {
              setStatus('denied');
            } else {
              setStatus('error');
            }
            console.error(`Erro de geolocalização: ${error.message}`);
          }
        );
      } catch (error) {
        console.error("Falha ao carregar o script do Google Maps:", error);
        setStatus('error');
      }
    };
    init();
  }, []);

  useEffect(() => {
    if (status !== 'success' || !userLocation || !mapRef.current || !window.google) {
      return;
    }
    
    const map = new window.google.maps.Map(mapRef.current, {
      center: userLocation,
      zoom: 14,
      disableDefaultUI: true,
      zoomControl: true,
    });

    new window.google.maps.Marker({
      position: userLocation,
      map: map,
      title: 'Sua Localização',
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: '#4285F4',
        fillOpacity: 1,
        strokeColor: 'white',
        strokeWeight: 2,
      },
    });

    const service = new window.google.maps.places.PlacesService(map);
    const searchKeywords = ['CAPS', 'Alcoólicos Anônimos', 'clínica de reabilitação'];
    
    const infoWindow = new window.google.maps.InfoWindow();

    searchKeywords.forEach(keyword => {
      service.nearbySearch(
        {
          location: userLocation,
          radius: 5000, // 5km
          keyword: keyword,
        },
        (results: any[], status: string) => {
          if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
            for (const place of results) {
              if (place.geometry?.location) {
                const marker = new window.google.maps.Marker({
                  map,
                  position: place.geometry.location,
                  title: place.name,
                });

                marker.addListener('click', () => {
                  infoWindow.setContent(`<div><strong>${place.name}</strong><br>${place.vicinity}</div>`);
                  infoWindow.open(map, marker);
                });
              }
            }
          }
        }
      );
    });

  }, [status, userLocation]);

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-600">Carregando mapa e obtendo sua localização...</p>
          </div>
        );
      case 'denied':
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <ExclamationTriangleIcon className="w-16 h-16 text-yellow-500 mb-4" />
                <h2 className="text-xl font-bold text-slate-800">Permissão de Localização Negada</h2>
                <p className="mt-2 text-slate-600 max-w-md">Para mostrar os pontos de apoio perto de você, precisamos da sua localização. Por favor, habilite a permissão de localização para este site nas configurações do seu navegador.</p>
            </div>
        );
      case 'error':
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <ExclamationTriangleIcon className="w-16 h-16 text-red-500 mb-4" />
                <h2 className="text-xl font-bold text-slate-800">Ocorreu um Erro</h2>
                <p className="mt-2 text-slate-600 max-w-md">Não foi possível carregar o mapa ou obter sua localização. Por favor, verifique sua conexão e tente novamente.</p>
            </div>
        );
      case 'success':
        return <div ref={mapRef} className="w-full h-full bg-slate-200" role="application" aria-label="Mapa com locais de apoio"></div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in flex flex-col h-[calc(100vh-150px)]">
      <header className="mb-6 flex-shrink-0">
        <button onClick={onBack} className="flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Voltar para o Painel
        </button>
        <h1 className="text-3xl font-bold text-slate-800 mt-4">Mapa de Ajuda</h1>
      </header>
      <main className="bg-white rounded-2xl shadow-lg flex-grow overflow-hidden">
        {renderContent()}
      </main>
    </div>
  );
};

export default HelpMapPage;