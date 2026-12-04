import React, { useState, useEffect } from 'react';
import {
  Sparkles, Menu, X, Lock, Unlock, Plus, Trash2, Check,
  Send, MessageCircle, Phone, Mail, Instagram, Facebook,
  ArrowRight, Palette, FileText, Download, Upload, Eye, CheckCircle2,
  ChevronRight, Calculator
} from 'lucide-react';

const DEFAULT_DATA = {
  brand: {
    name: 'OYECKDESIGN',
    slogan: 'le Design en MI-NSONE',
    heroBadge: 'Studio de Conception Graphique Premium • Libreville',
    heroTitle: 'Donnez une identité visuelle inoubliable à vos ambitions.',
    heroSubtitle: "D'affiches événementielles percutantes aux chartes graphiques complètes, OYECKDESIGN sublime votre image de marque avec précision, créativité et exigence.",
    ctaPrimary: 'Commander un design',
    ctaSecondary: 'Explorer le portfolio',
    stats: [
      { value: '250+', label: 'Projets livrés' },
      { value: '98%', label: 'Clients satisfaits' },
      { value: '24h–72h', label: 'Délais express' }
    ]
  },
  about: {
    title: 'La signature OYECKDESIGN',
    subtitle: 'Une approche créative exigeante où chaque détail raconte votre histoire.',
    description: "Basé à Libreville, OYECKDESIGN accompagne les entreprises, artistes, promoteurs d'événements et particuliers dans la création de supports visuels à fort impact. Notre philosophie — le Design en MI-NSONE — allie esthétique contemporaine, lisibilité stratégique et finition haut de gamme.",
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80',
    pillars: [
      { title: 'Identité Sur-Mesure', desc: 'Chaque création est pensée de zéro pour refléter votre ADN unique sans modèles génériques.' },
      { title: 'Impact Visuel Immédiat', desc: 'Contraste maîtrisé, typographie forte et hiérarchie claire pour capter l’attention dès la première seconde.' },
      { title: 'Fichiers Prêts à Imprimer & Web', desc: 'Livraison haute définition (CMJN 300 DPI pour l’impression et formats optimisés réseaux sociaux).' }
    ]
  },
  contact: {
    whatsapp: '241077926224',
    whatsappDisplay: '+241 07 79 26 224',
    email: 'Oyeckdesign@gmail.com',
    location: 'Libreville, Gabon',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    pin: '2410'
  },
  categories: ['Tous', 'Affiches', 'Logos & Identité', 'Cartes & Flyers', 'CV Design'],
  portfolio: [
    {
      id: 'p1',
      title: 'Gala Royal Night — Affiche Événementielle',
      category: 'Affiches',
      client: 'Prestige Events Gabon',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
      description: 'Affiche grand format et déclinaisons réseaux sociaux pour une soirée de gala VIP à Libreville.'
    },
    {
      id: 'p2',
      title: 'Identité Visuelle & Charte — Maison Kora',
      category: 'Logos & Identité',
      client: 'Maison Kora',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1000&q=80',
      description: 'Création complète du logotype, palette chromatique, typographies et guide d’utilisation.'
    },
    {
      id: 'p3',
      title: 'Cartes de Visite Luxe & Dorure',
      category: 'Cartes & Flyers',
      client: 'Cabinet Élite Conseil',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80',
      description: 'Design recto-verso minimaliste avec finitions vernis sélectif et mise en page éditoriale.'
    },
    {
      id: 'p4',
      title: 'Campagne Publicitaire Urbaine — AfroTech',
      category: 'Affiches',
      client: 'AfroTech Summit',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1000&q=80',
      description: 'Série de visuels publicitaires 4x3 et bannières digitales haute visibilité.'
    },
    {
      id: 'p5',
      title: 'CV Exécutif & Portfolio Cadre',
      category: 'CV Design',
      client: 'Direction Financière',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=80',
      description: 'Structuration moderne et élégante valorisant le parcours et les compétences clés.'
    },
    {
      id: 'p6',
      title: 'Flyer Promotionnel Lancement Produit',
      category: 'Cartes & Flyers',
      client: 'Glow Beauty Studio',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80',
      description: 'Flyer A5 haute conversion avec QR code intégré et déclinaison story WhatsApp/Instagram.'
    }
  ],
  services: [
    { id: 's1', title: 'Affiches Événementielles & Pub', price: 'À partir de 15 000 FCFA', numericPrice: 15000, desc: 'Concerts, soirées, conférences, promotions commerciales et visuels réseaux sociaux.' },
    { id: 's2', title: 'Création de Logo Professionnel', price: 'À partir de 35 000 FCFA', numericPrice: 35000, desc: '3 propositions créatives, fichiers vectoriels HD, versions fond clair/sombre et transparent.' },
    { id: 's3', title: 'Charte Graphique & Identité', price: 'À partir de 85 000 FCFA', numericPrice: 85000, desc: 'Logo complet, codes couleurs, typographies, mockups et règles d’application.' },
    { id: 's4', title: 'Cartes de Visite & Flyers', price: 'À partir de 12 000 FCFA', numericPrice: 12000, desc: 'Mise en page recto-verso prête pour l’imprimerie avec fonds perdus conformes.' },
    { id: 's5', title: 'CV Design & Lettre Moderne', price: 'À partir de 10 000 FCFA', numericPrice: 10000, desc: 'Curriculum Vitae attractif et structuré pour décrocher vos entretiens.' }
  ],
  packs: [
    {
      id: 'pk1',
      name: 'Pack Essentiel',
      price: '25 000 FCFA',
      badge: 'Idéal Lancement',
      highlighted: false,
      features: ['1 Affiche publicitaire ou Flyer HD', 'Déclinaison format Story WhatsApp/IG', '2 séries de retouches incluses', 'Livraison sous 24h à 48h']
    },
    {
      id: 'pk2',
      name: 'Pack Business Pro',
      price: '75 000 FCFA',
      badge: 'Le Plus Choisi',
      highlighted: true,
      features: ['Création de Logo sur-mesure (3 pistes)', 'Design Carte de visite recto-verso', '1 Flyer promotionnel ou visuel social', 'Fichiers sources vectoriels + HD', 'Retouches illimitées jusqu’à validation']
    },
    {
      id: 'pk3',
      name: 'Pack Signature MI-NSONE',
      price: '150 000 FCFA',
      badge: 'Identité Complète',
      highlighted: false,
      features: ['Logo + Charte graphique complète PDF', 'Papeterie (Carte visite, en-tête, cachet)', 'Kit 5 visuels réseaux sociaux', 'Accompagnement prioritaire WhatsApp']
    }
  ],
  articles: [
    {
      id: 'a1',
      title: 'Pourquoi une affiche bien structurée multiplie vos ventes par 3',
      category: 'Stratégie Visuelle',
      readTime: '3 min',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80',
      summary: 'Découvrez la règle des 3 secondes en communication visuelle et comment guider le regard de vos clients.',
      content: "Sur les réseaux sociaux comme dans la rue, un prospect accorde moins de trois secondes à un visuel avant de passer au suivant. Une affiche réussie repose sur trois piliers : une accroche principale ultra-lisible, un contraste fort entre l'arrière-plan et le texte, et un appel à l'action clair."
    },
    {
      id: 'a2',
      title: 'Logo vs Charte Graphique : quelle différence pour votre marque ?',
      category: 'Identité de Marque',
      readTime: '4 min',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
      summary: 'Comprendre pourquoi un simple logo ne suffit pas toujours à bâtir une image crédible et durable.',
      content: "Le logo est le visage de votre entreprise, mais la charte graphique en est le code vestimentaire et la personnalité."
    },
    {
      id: 'a3',
      title: 'Préparer ses fichiers pour l’imprimerie sans mauvaise surprise',
      category: 'Conseils Techniques',
      readTime: '3 min',
      image: 'https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=900&q=80',
      summary: 'Résolution 300 DPI, mode colorimétrique CMJN et fonds perdus : les indispensables avant impression.',
      content: "Pour un rendu net sur bâche, flyer ou carte de visite, il est indispensable de travailler en 300 DPI, en profil CMJN."
    }
  ],
  messages: [
    {
      id: 'm1',
      clientName: 'Marc Ndong',
      clientContact: '+241 06 12 34 56',
      service: 'Affiche Événementielle',
      budget: '25 000 FCFA',
      text: 'Bonjour OYECKDESIGN, je souhaite commander une affiche pour un concert le mois prochain.',
      date: 'Aujourd’hui, 10:15',
      reply: 'Bonjour Marc ! Avec plaisir, envoyez-nous les détails sur WhatsApp.'
    }
  ]
};

const STORAGE_KEY = 'oyeckdesign_cms_v1';

export default function App() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_DATA;
    } catch {
      return DEFAULT_DATA;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error(e);
    }
  }, [data]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState('portfolio');
  const [saveToast, setSaveToast] = useState('');

  const [newItem, setNewItem] = useState({ title: '', category: 'Affiches', client: '', year: '2026', image: '', description: '' });
  const [newService, setNewService] = useState({ title: '', price: '', numericPrice: 15000, desc: '' });
  const [newArticle, setNewArticle] = useState({ title: '', category: 'Conseils Design', readTime: '3 min', image: '', summary: '', content: '' });

  const [selectedQuoteIds, setSelectedQuoteIds] = useState(['s1']);
  const [urgentDelivery, setUrgentDelivery] = useState(false);

  const [orderForm, setOrderForm] = useState({ name: '', phone: '', service: 'Affiches Événementielles & Pub', details: '' });
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [replyDrafts, setReplyDrafts] = useState({});

  const triggerToast = (msg) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(''), 3000);
  };

  const openWhatsApp = (text) => {
    const cleanNumber = (data.contact.whatsapp || '241077926224').replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleAdminButtonClick = () => {
    if (isAdmin) {
      setAdminOpen(true);
    } else {
      setPinInput('');
      setPinError('');
      setPinModalOpen(true);
    }
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput === (data.contact.pin || '2410')) {
      setIsAdmin(true);
      setPinModalOpen(false);
      setAdminOpen(true);
      triggerToast('Espace Studio déverrouillé');
    } else {
      setPinError('Code PIN incorrect.');
    }
  };

  const handleLockAdmin = () => {
    setIsAdmin(false);
    setAdminOpen(false);
    triggerToast('Espace Studio verrouillé');
  };

  const handleImageUpload = (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => callback(reader.result);
    reader.readAsDataURL(file);
  };

  const handleAddPortfolio = (e) => {
    e.preventDefault();
    if (!newItem.title || !newItem.image) return;
    const created = { ...newItem, id: 'p_' + Date.now() };
    setData(prev => ({ ...prev, portfolio: [created, ...prev.portfolio] }));
    setNewItem({ title: '', category: 'Affiches', client: '', year: '2026', image: '', description: '' });
    triggerToast('Création ajoutée au portfolio !');
  };

  const handleDeletePortfolio = (id) => {
    setData(prev => ({ ...prev, portfolio: prev.portfolio.filter(item => item.id !== id) }));
    triggerToast('Élément supprimé');
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (!orderForm.name || !orderForm.details) return;
    const newMsg = {
      id: 'm_' + Date.now(),
      clientName: orderForm.name,
      clientContact: orderForm.phone || 'Non précisé',
      service: orderForm.service,
      budget: 'Sur demande',
      text: orderForm.details,
      date: 'À l’instant',
      reply: ''
    };
    setData(prev => ({ ...prev, messages: [newMsg, ...prev.messages] }));
    const waText = `Bonjour *${data.brand.name}* (${data.brand.slogan}) 👋\n\nJe souhaite passer une commande :\n• *Nom :* ${orderForm.name}\n• *Contact :* ${orderForm.phone || 'N/A'}\n• *Prestation :* ${orderForm.service}\n• *Détails du projet :* ${orderForm.details}`;
    openWhatsApp(waText);
    setOrderForm({ name: '', phone: '', service: orderForm.service, details: '' });
    triggerToast('Commande enregistrée et transférée sur WhatsApp !');
  };

  const toggleQuoteService = (id) => {
    setSelectedQuoteIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const quoteTotal = data.services.filter(s => selectedQuoteIds.includes(s.id)).reduce((acc, s) => acc + (Number(s.numericPrice) || 0), 0) + (urgentDelivery ? 10000 : 0);

  const handleSendQuoteToWhatsApp = () => {
    const chosen = data.services.filter(s => selectedQuoteIds.includes(s.id)).map(s => `- ${s.title} (${s.price})`).join('\n');
    const waText = `Bonjour *${data.brand.name}* 👋\nVoici mon estimation :\n\n${chosen || '- Projet sur-mesure'}${urgentDelivery ? '\n- Option Livraison Express 24h (+10 000 FCFA)' : ''}\n\n*Estimation totale :* ${quoteTotal.toLocaleString('fr-FR')} FCFA`;
    openWhatsApp(waText);
  };

  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const waText = `Bonjour *${data.brand.name}* (${data.brand.slogan}) 👋\n${chatInput}`;
    openWhatsApp(waText);
    setChatInput('');
    setChatOpen(false);
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `oyeckdesign-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.brand && parsed.portfolio) {
          setData(parsed);
          triggerToast('Sauvegarde restaurée avec succès !');
        }
      } catch {
        alert('Fichier invalide.');
      }
    };
    reader.readAsText(file);
  };

  const filteredPortfolio = activeCategory === 'Tous' ? data.portfolio : data.portfolio.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0B0614] text-white selection:bg-[#FF6B00] selection:text-white font-sans">
      {saveToast && (
        <div className="fixed top-20 right-5 z-50 flex items-center gap-2 bg-[#1D0F36] border border-[#FF6B00] text-white px-4 py-3 rounded-xl shadow-2xl">
          <CheckCircle2 className="w-5 h-5 text-[#FF6B00]" />
          <span className="text-sm font-medium">{saveToast}</span>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-[#0B0614]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#accueil" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#6D28D9] via-[#5B21B6] to-[#FF6B00] flex items-center justify-center shadow-lg shadow-[#6D28D9]/30">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-wider text-white block leading-none">{data.brand.name}</span>
              <span className="text-[11px] font-semibold tracking-widest uppercase text-[#FF6B00] block mt-1">{data.brand.slogan}</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/80">
            <a href="#accueil" className="hover:text-[#FF6B00] transition">Accueil</a>
            <a href="#portfolio" className="hover:text-[#FF6B00] transition">Portfolio</a>
            <a href="#apropos" className="hover:text-[#FF6B00] transition">À propos</a>
            <a href="#services" className="hover:text-[#FF6B00] transition">Services & Tarifs</a>
            <a href="#conseils" className="hover:text-[#FF6B00] transition">Conseils</a>
            <a href="#contact" className="hover:text-[#FF6B00] transition">Contact</a>
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={handleAdminButtonClick}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition ${
                isAdmin ? 'bg-[#6D28D9] border-[#8B5CF6] text-white' : 'bg-white/5 border-white/15 text-white/90 hover:border-[#FF6B00]'
              }`}
            >
              {isAdmin ? <Unlock className="w-4 h-4 text-[#FF6B00]" /> : <Lock className="w-4 h-4 text-[#FF6B00]" />}
              Gérer mon Portfolio
            </button>
            {isAdmin && (
              <button onClick={handleLockAdmin} title="Verrouiller" className="p-2.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300">
                <Lock className="w-4 h-4" />
              </button>
            )}
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#120A22] border-b border-white/10 px-6 py-5 space-y-4">
            <div className="flex flex-col space-y-3 text-sm font-medium">
              <a href="#accueil" onClick={() => setMobileMenuOpen(false)}>Accueil</a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
              <a href="#apropos" onClick={() => setMobileMenuOpen(false)}>À propos</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services & Tarifs</a>
              <a href="#conseils" onClick={() => setMobileMenuOpen(false)}>Conseils</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
            <button
              onClick={() => { setMobileMenuOpen(false); handleAdminButtonClick(); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold bg-[#6D28D9] text-white"
            >
              <Lock className="w-4 h-4 text-[#FF6B00]" /> Gérer mon Portfolio
            </button>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="accueil" className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-[#FF6B00]">
                <Sparkles className="w-4 h-4" />
                <span>{data.brand.heroBadge}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">{data.brand.heroTitle}</h1>
              <p className="text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">{data.brand.heroSubtitle}</p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a href="#contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-[#FF8533] text-white font-bold text-sm shadow-xl">
                  {data.brand.ctaPrimary} <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#portfolio" className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white/5 border border-white/15 text-white font-semibold text-sm">
                  {data.brand.ctaSecondary}
                </a>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                {data.brand.stats.map((st, idx) => (
                  <div key={idx}>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">{st.value}</div>
                    <div className="text-xs sm:text-sm text-white/60 mt-1">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl p-4 bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/15 shadow-2xl">
                <img src={data.portfolio[0]?.image || data.about.image} alt="Showcase" className="w-full h-[380px] object-cover rounded-2xl" />
                <div className="mt-4 p-4 rounded-2xl bg-[#140B26] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#FF6B00] font-bold">{data.brand.slogan}</span>
                    <h3 className="text-base font-bold text-white mt-0.5">{data.portfolio[0]?.title}</h3>
                  </div>
                  <a href="#portfolio" className="w-10 h-10 rounded-xl bg-[#6D28D9] flex items-center justify-center text-white"><ArrowRight className="w-5 h-5" /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-20 bg-[#0F081C] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">Nos Réalisations</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Portfolio Créatif</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${activeCategory === cat ? 'bg-[#FF6B00] text-white' : 'bg-white/5 text-white/75 border border-white/10'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPortfolio.map((item) => (
              <div key={item.id} onClick={() => setSelectedProject(item)} className="group cursor-pointer rounded-3xl overflow-hidden bg-[#160C28] border border-white/10 hover:border-[#FF6B00]/65 transition flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0B0614]/80 text-[11px] font-bold text-[#FF6B00]">{item.category}</span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#FF6B00]">{item.title}</h3>
                    <p className="text-sm text-white/65 mt-2 line-clamp-2">{item.description}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                    <span>{item.client}</span>
                    <span className="text-white font-semibold flex items-center gap-1">Aperçu <Eye className="w-3.5 h-3.5 text-[#FF6B00]" /></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="apropos" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <img src={data.about.image} alt="À propos" className="w-full h-[420px] object-cover" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#0B0614]/90 backdrop-blur-md border border-white/15">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">{data.brand.name}</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{data.brand.slogan}</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">À propos de nous</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{data.about.title}</h2>
              <p className="text-lg font-medium text-[#C4B5FD]">{data.about.subtitle}</p>
              <p className="text-white/75 leading-relaxed">{data.about.description}</p>
              <div className="grid sm:grid-cols-3 gap-4 pt-4">
                {data.about.pillars.map((pillar, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-[#160C28] border border-white/10 space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-[#6D28D9]/30 text-[#FF6B00] flex items-center justify-center font-bold">0{idx + 1}</div>
                    <h3 className="font-bold text-white text-sm">{pillar.title}</h3>
                    <p className="text-xs text-white/65">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES & PRICING */}
      <section id="services" className="py-20 bg-[#0F081C] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">Prestations & Expertise</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Nos Services Graphiques</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.services.map((srv) => (
                <div key={srv.id} className="p-6 rounded-3xl bg-[#160C28] border border-white/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="p-2.5 rounded-xl bg-[#6D28D9]/25 text-[#FF6B00]"><Palette className="w-5 h-5" /></span>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/5 text-[#FF6B00]">{srv.price}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{srv.title}</h3>
                    <p className="text-sm text-white/65 mt-2">{srv.desc}</p>
                  </div>
                  <button onClick={() => openWhatsApp(`Bonjour *${data.brand.name}* 👋, je suis intéressé(e) par : *${srv.title}* (${srv.price}).`)} className="mt-6 w-full py-3 rounded-xl bg-white/5 hover:bg-[#FF6B00] text-white text-xs font-bold transition flex items-center justify-center gap-2">
                    Commander sur WhatsApp <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Devis Simulator */}
          <div className="rounded-3xl p-8 bg-gradient-to-r from-[#1D0E38] to-[#140A26] border border-white/15">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF6B00]"><Calculator className="w-4 h-4" /> Simulateur de devis</div>
                <h3 className="text-2xl font-extrabold text-white">Composez votre commande sur-mesure</h3>
                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  {data.services.map((srv) => {
                    const active = selectedQuoteIds.includes(srv.id);
                    return (
                      <button key={srv.id} type="button" onClick={() => toggleQuoteService(srv.id)} className={`p-3.5 rounded-2xl text-left border transition flex items-center justify-between ${active ? 'bg-[#6D28D9]/40 border-[#FF6B00] text-white' : 'bg-white/5 border-white/10 text-white/75'}`}>
                        <div>
                          <div className="text-xs font-bold">{srv.title}</div>
                          <div className="text-[11px] text-[#FF6B00] mt-0.5">{srv.price}</div>
                        </div>
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center ${active ? 'bg-[#FF6B00] text-white' : 'border border-white/30'}`}>{active && <Check className="w-3.5 h-3.5" />}</div>
                      </button>
                    );
                  })}
                </div>
                <label className="flex items-center gap-3 pt-2 cursor-pointer text-sm text-white/85">
                  <input type="checkbox" checked={urgentDelivery} onChange={(e) => setUrgentDelivery(e.target.checked)} className="w-4 h-4 accent-[#FF6B00]" />
                  <span>Option Livraison Express sous 24h (+10 000 FCFA)</span>
                </label>
              </div>
              <div className="lg:col-span-5 p-6 rounded-2xl bg-[#0B0614] border border-white/10 space-y-4">
                <div className="text-xs uppercase tracking-widest text-white/60 font-semibold">Estimation indicative</div>
                <div className="text-4xl font-extrabold text-[#FF6B00]">{quoteTotal.toLocaleString('fr-FR')} FCFA</div>
                <button type="button" onClick={handleSendQuoteToWhatsApp} className="w-full py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm flex items-center justify-center gap-2 transition">
                  <MessageCircle className="w-5 h-5" /> Envoyer mon devis sur WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONSEILS */}
      <section id="conseils" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">Ressources & Astuces</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Conseils en Conception Graphique</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {data.articles.map((art) => (
              <article key={art.id} onClick={() => setSelectedArticle(art)} className="cursor-pointer group rounded-3xl overflow-hidden bg-[#160C28] border border-white/10 hover:border-[#FF6B00]/50 transition flex flex-col">
                <div className="h-48 overflow-hidden relative">
                  <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0B0614]/80 text-[11px] font-bold text-[#FF6B00]">{art.category}</span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-white/50 mb-2">{art.readTime} de lecture</div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#FF6B00]">{art.title}</h3>
                    <p className="text-sm text-white/65 mt-2 line-clamp-3">{art.summary}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10 text-xs font-bold text-[#FF6B00] flex items-center gap-1">Lire l’article <ChevronRight className="w-4 h-4" /></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-[#0F081C] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">Démarrer un projet</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Parlons de votre identité visuelle</h2>
              <p className="text-white/70 leading-relaxed">Remplissez le formulaire de commande ou contactez-nous directement sur WhatsApp.</p>
              <div className="space-y-4 pt-2">
                <a href={`https://wa.me/${data.contact.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-[#160C28] border border-white/10 hover:border-[#25D366]">
                  <div className="w-11 h-11 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center"><Phone className="w-5 h-5" /></div>
                  <div>
                    <div className="text-xs text-white/50">WhatsApp Direct</div>
                    <div className="text-sm font-bold text-white">{data.contact.whatsappDisplay}</div>
                  </div>
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <form onSubmit={handleOrderSubmit} className="p-8 rounded-3xl bg-[#160C28] border border-white/10 space-y-5">
                <h3 className="text-xl font-extrabold text-white">Formulaire de Commande Rapide</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/70 mb-1.5">Votre Nom *</label>
                    <input type="text" required value={orderForm.name} onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })} placeholder="Ex: Jean Mba" className="w-full px-4 py-3 rounded-xl bg-[#0B0614] border border-white/15 text-sm text-white focus:border-[#FF6B00] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/70 mb-1.5">Votre WhatsApp</label>
                    <input type="text" value={orderForm.phone} onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })} placeholder="+241 07..." className="w-full px-4 py-3 rounded-xl bg-[#0B0614] border border-white/15 text-sm text-white focus:border-[#FF6B00] outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/70 mb-1.5">Service souhaité</label>
                  <select value={orderForm.service} onChange={(e) => setOrderForm({ ...orderForm, service: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#0B0614] border border-white/15 text-sm text-white focus:border-[#FF6B00] outline-none">
                    {data.services.map((s) => (<option key={s.id} value={s.title}>{s.title} ({s.price})</option>))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/70 mb-1.5">Détails *</label>
                  <textarea rows="4" required value={orderForm.details} onChange={(e) => setOrderForm({ ...orderForm, details: e.target.value })} placeholder="Décrivez votre besoin..." className="w-full px-4 py-3 rounded-xl bg-[#0B0614] border border-white/15 text-sm text-white focus:border-[#FF6B00] outline-none" />
                </div>
                <button type="submit" className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#6D28D9] to-[#FF6B00] text-white font-bold text-sm flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Envoyer la commande sur WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#07040D] border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-lg font-extrabold text-white">{data.brand.name}</span>
            <span className="block text-xs text-[#FF6B00] font-semibold uppercase tracking-widest mt-0.5">{data.brand.slogan}</span>
          </div>
          <p className="text-xs text-white/50">© {new Date().getFullYear()} {data.brand.name}. Tous droits réservés.</p>
        </div>
      </footer>

      {/* WHATSAPP FLOAT */}
      <div className="fixed bottom-6 right-6 z-40">
        {chatOpen && (
          <div className="mb-3 w-80 rounded-3xl bg-[#160C28] border border-white/15 shadow-2xl overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-[#6D28D9] to-[#25D366] flex items-center justify-between">
              <div className="text-sm font-extrabold text-white">{data.brand.name}</div>
              <button onClick={() => setChatOpen(false)} className="text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleChatSend} className="p-4 space-y-3">
              <textarea rows="3" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Votre message..." className="w-full p-3 rounded-xl bg-[#0B0614] border border-white/15 text-xs text-white outline-none focus:border-[#25D366]" />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-xs flex items-center justify-center gap-2"><Send className="w-3.5 h-3.5" /> Continuer sur WhatsApp</button>
            </form>
          </div>
        )}
        <button onClick={() => setChatOpen(!chatOpen)} className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs shadow-2xl">
          <MessageCircle className="w-5 h-5" /> WhatsApp
        </button>
      </div>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div onClick={() => setSelectedProject(null)} className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="max-w-3xl w-full rounded-3xl bg-[#160C28] border border-white/15 overflow-hidden shadow-2xl">
            <div className="relative">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full max-h-[65vh] object-contain bg-black" />
              <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-white">{selectedProject.title}</h3>
                <p className="text-sm text-white/70 mt-1">{selectedProject.description}</p>
              </div>
              <button onClick={() => openWhatsApp(`Bonjour, je souhaite commander un design similaire à *${selectedProject.title}*.`)} className="px-5 py-3 rounded-xl bg-[#FF6B00] text-white font-bold text-xs">Commander</button>
            </div>
          </div>
        </div>
      )}

      {/* ARTICLE MODAL */}
      {selectedArticle && (
        <div onClick={() => setSelectedArticle(null)} className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="max-w-2xl w-full rounded-3xl bg-[#160C28] border border-white/15 overflow-hidden shadow-2xl max-h-[85vh] overflow-y-auto">
            <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-56 object-cover" />
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#FF6B00] uppercase">{selectedArticle.category}</span>
                <button onClick={() => setSelectedArticle(null)} className="p-1.5 rounded-lg bg-white/10 text-white"><X className="w-4 h-4" /></button>
              </div>
              <h3 className="text-2xl font-extrabold text-white">{selectedArticle.title}</h3>
              <p className="text-sm text-white/80 leading-relaxed whitespace-pre-line">{selectedArticle.content}</p>
            </div>
          </div>
        </div>
      )}

      {/* PIN MODAL */}
      {pinModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="max-w-sm w-full rounded-3xl bg-[#160C28] border border-white/15 p-7 space-y-5">
            <div className="flex items-center justify-between">
              <div className="text-[#FF6B00] font-bold text-sm">Code PIN Studio (Défaut: 2410)</div>
              <button onClick={() => setPinModalOpen(false)} className="text-white/60"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handlePinSubmit} className="space-y-4">
              <input type="password" maxLength={8} autoFocus value={pinInput} onChange={(e) => setPinInput(e.target.value)} placeholder="••••" className="w-full text-center tracking-[0.5em] text-xl font-bold py-3 rounded-xl bg-[#0B0614] border border-white/20 text-white outline-none" />
              {pinError && <p className="text-xs text-red-400 text-center">{pinError}</p>}
              <button type="submit" className="w-full py-3 rounded-xl bg-[#FF6B00] text-white font-bold text-sm">Déverrouiller</button>
            </form>
          </div>
        </div>
      )}

      {/* ADMIN PANEL */}
      {adminOpen && isAdmin && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-2 sm:p-4">
          <div className="w-full max-w-5xl h-[90vh] rounded-3xl bg-[#120A22] border border-white/15 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-[#1A0E30] border-b border-white/10 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-white">Studio Sans Code — OYECKDESIGN</h2>
              <div className="flex gap-2">
                <button onClick={handleLockAdmin} className="px-3 py-2 rounded-xl bg-red-500/20 text-red-300 text-xs font-bold">Verrouiller</button>
                <button onClick={() => setAdminOpen(false)} className="p-2 rounded-xl bg-white/10 text-white"><X className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="px-6 py-3 bg-[#0E071B] border-b border-white/10 flex gap-2 overflow-x-auto">
              {[
                { id: 'portfolio', label: '1. Portfolio' },
                { id: 'services', label: '2. Services' },
                { id: 'settings', label: '3. Paramètres & Sauvegarde' },
                { id: 'messages', label: `4. Commandes (${data.messages.length})` }
              ].map(t => (
                <button key={t.id} onClick={() => setAdminTab(t.id)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${adminTab === t.id ? 'bg-[#FF6B00] text-white' : 'bg-white/5 text-white/70'}`}>{t.label}</button>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {adminTab === 'portfolio' && (
                <div className="space-y-6">
                  <form onSubmit={handleAddPortfolio} className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <h3 className="font-bold text-sm text-[#FF6B00]">Ajouter une réalisation</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input type="text" required placeholder="Titre" value={newItem.title} onChange={e => setNewItem({ ...newItem, title: e.target.value })} className="px-3 py-2 rounded-xl bg-[#0B0614] border border-white/15 text-xs text-white" />
                      <input type="text" placeholder="Lien URL de l'image" value={newItem.image} onChange={e => setNewItem({ ...newItem, image: e.target.value })} className="px-3 py-2 rounded-xl bg-[#0B0614] border border-white/15 text-xs text-white" />
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-bold cursor-pointer">
                      <Upload className="w-4 h-4" /> Importer une image
                      <input type="file" accept="image/*" className="hidden" onChange={e => handleImageUpload(e, b64 => setNewItem({ ...newItem, image: b64 }))} />
                    </label>
                    <button type="submit" className="ml-3 px-6 py-2 rounded-xl bg-[#FF6B00] text-white text-xs font-bold">Ajouter</button>
                  </form>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {data.portfolio.map(item => (
                      <div key={item.id} className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                        <img src={item.image} alt="" className="w-full h-32 object-cover rounded-xl" />
                        <div className="text-xs font-bold">{item.title}</div>
                        <button onClick={() => handleDeletePortfolio(item.id)} className="w-full py-1.5 rounded-xl bg-red-500/20 text-red-300 text-xs font-bold">Supprimer</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {adminTab === 'services' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                    <h3 className="font-bold text-sm text-[#FF6B00]">Ajouter un service</h3>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <input type="text" placeholder="Nom" value={newService.title} onChange={e => setNewService({ ...newService, title: e.target.value })} className="px-3 py-2 rounded-xl bg-[#0B0614] border border-white/15 text-xs text-white" />
                      <input type="text" placeholder="Prix affiché" value={newService.price} onChange={e => setNewService({ ...newService, price: e.target.value })} className="px-3 py-2 rounded-xl bg-[#0B0614] border border-white/15 text-xs text-white" />
                      <input type="number" placeholder="Prix numérique" value={newService.numericPrice} onChange={e => setNewService({ ...newService, numericPrice: Number(e.target.value) })} className="px-3 py-2 rounded-xl bg-[#0B0614] border border-white/15 text-xs text-white" />
                    </div>
                    <button onClick={() => {
                      if (!newService.title) return;
                      setData({ ...data, services: [...data.services, { ...newService, id: 's_' + Date.now() }] });
                      setNewService({ title: '', price: '', numericPrice: 15000, desc: '' });
                      triggerToast('Service ajouté');
                    }} className="px-5 py-2 rounded-xl bg-[#FF6B00] text-white text-xs font-bold">Ajouter</button>
                  </div>
                </div>
              )}
              {adminTab === 'settings' && (
                <div className="space-y-4">
                  <button onClick={handleExportBackup} className="px-4 py-2.5 rounded-xl bg-[#6D28D9] text-white text-xs font-bold flex items-center gap-2">
                    <Download className="w-4 h-4" /> Télécharger ma sauvegarde (.json)
                  </button>
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold cursor-pointer">
                    <Upload className="w-4 h-4" /> Restaurer une sauvegarde
                    <input type="file" accept=".json" className="hidden" onChange={handleImportBackup} />
                  </label>
                </div>
              )}
              {adminTab === 'messages' && (
                <div className="space-y-4">
                  {data.messages.map(msg => (
                    <div key={msg.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                      <div className="font-bold text-sm">{msg.clientName} ({msg.service})</div>
                      <p className="text-xs text-white/80">{msg.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
