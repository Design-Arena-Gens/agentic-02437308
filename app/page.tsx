'use client';

import { useState, useEffect } from 'react';

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Jogerő a szabálysértési tv alapján",
      subtitle: "Bevezetés és fogalmi meghatározás",
      content: [
        "• A jogerő a közigazgatási határozatok egyik legfontosabb jellemzője",
        "• A szabálysértésekről szóló 2012. évi II. törvény szerint szabályozott",
        "• Biztosítja a jogbiztonságot és a határozatok végleges érvényét",
        "• Két típusa: anyagi és alaki jogerő"
      ],
      icon: "⚖️"
    },
    {
      title: "A jogerő beálltának feltételei",
      subtitle: "Mikor válik jogerőssé a határozat?",
      content: [
        "• Fellebbezés elmulasztása esetén: 15 nap elteltével",
        "• Fellebbezési jogról való lemondás esetén",
        "• Másodfokú határozat meghozatalával",
        "• Fellebbezhetetlen határozat esetén: azonnal",
        "• Tájékoztatási kötelezettség: a hatóság köteles tájékoztatni a jogerőről"
      ],
      icon: "📋"
    },
    {
      title: "A jogerő joghatásai",
      subtitle: "Milyen következményekkel jár?",
      content: [
        "• Végrehajthatóság: a határozat végrehajtható lesz",
        "• Megváltoztathatatlanság: a hatóság nem változtathatja meg",
        "• Felülvizsgálati lehetőség: rendkívüli jogorvoslat (perújítás)",
        "• Kötelező erő: a határozatban foglaltakat végre kell hajtani",
        "• Bírói felülvizsgálat: közigazgatási per kezdeményezhető"
      ],
      icon: "✓"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const slide = slides[currentSlide];

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      overflow: 'hidden'
    }}>
      {/* Slide Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '60px',
          maxWidth: '1000px',
          width: '100%',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          minHeight: '500px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          {/* Icon */}
          <div style={{
            fontSize: '80px',
            textAlign: 'center',
            marginBottom: '30px'
          }}>
            {slide.icon}
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            color: '#2d3748',
            margin: '0 0 20px 0',
            textAlign: 'center'
          }}>
            {slide.title}
          </h1>

          {/* Subtitle */}
          <h2 style={{
            fontSize: '28px',
            fontWeight: '500',
            color: '#667eea',
            margin: '0 0 40px 0',
            textAlign: 'center'
          }}>
            {slide.subtitle}
          </h2>

          {/* Content */}
          <div style={{
            fontSize: '22px',
            lineHeight: '1.8',
            color: '#4a5568',
            flex: 1
          }}>
            {slide.content.map((line, index) => (
              <div key={index} style={{
                marginBottom: '15px',
                paddingLeft: '20px'
              }}>
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '30px 60px',
        color: 'white'
      }}>
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          style={{
            background: currentSlide === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.3)',
            border: 'none',
            borderRadius: '12px',
            padding: '15px 30px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: 'white',
            cursor: currentSlide === 0 ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s',
            opacity: currentSlide === 0 ? 0.5 : 1
          }}
          onMouseEnter={(e) => {
            if (currentSlide !== 0) {
              e.currentTarget.style.background = 'rgba(255,255,255,0.4)';
            }
          }}
          onMouseLeave={(e) => {
            if (currentSlide !== 0) {
              e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
            }
          }}
        >
          ← Előző
        </button>

        <div style={{
          fontSize: '18px',
          fontWeight: 'bold'
        }}>
          {currentSlide + 1} / {slides.length}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          style={{
            background: currentSlide === slides.length - 1 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.3)',
            border: 'none',
            borderRadius: '12px',
            padding: '15px 30px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: 'white',
            cursor: currentSlide === slides.length - 1 ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s',
            opacity: currentSlide === slides.length - 1 ? 0.5 : 1
          }}
          onMouseEnter={(e) => {
            if (currentSlide !== slides.length - 1) {
              e.currentTarget.style.background = 'rgba(255,255,255,0.4)';
            }
          }}
          onMouseLeave={(e) => {
            if (currentSlide !== slides.length - 1) {
              e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
            }
          }}
        >
          Következő →
        </button>
      </div>

      {/* Keyboard navigation hint */}
      <div style={{
        position: 'absolute',
        bottom: '100px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: 'rgba(255,255,255,0.6)',
        fontSize: '14px',
        textAlign: 'center'
      }}>
        Használd a bal/jobb nyíl billentyűket a navigáláshoz
      </div>
    </div>
  );
}
