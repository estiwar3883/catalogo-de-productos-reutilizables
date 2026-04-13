import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import Card from "./components/card/card";
import Button from "./components/button/button";
import Badge from "./components/Badge/Badge";

// Tipamos los datos para garantizar consistencia y escalabilidad
interface Product {
  id: number;
  title: string;
  type: "black" | "green" | "white";
  imageUrl: string;
  isNew?: boolean;
  onSale?: boolean;
  price: string;
  category: string;
}

// Datos de ejemplo para poblar el catálogo con más cartas
const initialProducts: Product[] = [
  { id: 1, title: "Gaming Laptop Pro", type: "black", imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500", isNew: true, onSale: true, price: "$2,499.00", category: "Computadoras" },
  { id: 2, title: "Edición Setup Green", type: "green", imageUrl: "https://i.pinimg.com/736x/36/95/55/369555c3cf4e333963452739146b1dd0.jpg", isNew: false, onSale: true, price: "$1,850.00", category: "Setups Complete" },
  { id: 3, title: "Auriculares Audio-Pro 360", type: "white", imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", isNew: true, onSale: false, price: "$399.00", category: "Audio" },
  { id: 4, title: "Silla Ergonómica Stealth", type: "black", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0hXXnbmld79KJa44V2IzU2h8iGsXTzyqdKg&s", isNew: false, onSale: true, price: "$750.00", category: "Muebles" },
  { id: 5, title: "Estación de Trabajo Creator", type: "white", imageUrl: "https://i.ytimg.com/vi/W4bdqbgoekQ/hqdefault.jpg", isNew: true, onSale: true, price: "$3,100.00", category: "Computadoras" },
  { id: 6, title: "Pack Teclado y Ratón RGB", type: "green", imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500", isNew: false, onSale: false, price: "$210.00", category: "Accesorios" },
];

function App() {
  const [products] = useState<Product[]>(initialProducts);

  // Variantes para la animación de Framer Motion
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15 // Esto hace que las tarjetas aparezcan una tras otra
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0, scale: 0.9 },
    visible: { 
      y: 0, 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <div style={{ padding: "60px 20px", backgroundColor: "#0f172a", minHeight: "100vh", color: "white" }}>
      
      {/* Encabezado del Catálogo */}
      <header style={{ marginBottom: "60px", textAlign: "center" }}>
        <h1 style={{ fontSize: "3rem", margin: "0 0 10px 0", letterSpacing: "-1px" }}>Catálogo de Componentes</h1>
        <p style={{ fontSize: "1.2rem", color: "#94a3b8", maxWidth: "600px", margin: "0 auto" }}>
          Un listado completo de todos los productos y variaciones de diseño.
        </p>
      </header>
      
      {/* GRID AUTOMÁTICO - Esto organiza las tarjetas solas */}
      <motion.div 
        className="card-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", // Aumentamos un poco el mínimo
            gap: "40px", // Más espacio entre cartas
            padding: "20px",
            maxWidth: "1400px", 
            margin: "0 auto" 
        }}
        >
        <AnimatePresence>
          {products.map((p) => (
            <motion.div key={p.id} variants={itemVariants} layoutId={`card-${p.id}`}>
              <Card 
                title={p.title} 
                type={p.type} 
                imageUrl={p.imageUrl}
                footer={
                  <div style={{ display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "1.2rem", fontWeight: 700 }}>{p.price}</span>
                    <Button text="Añadir al Carrito" variant="primary" size="md" />
                  </div>
                }
              >
                {p.isNew && <Badge label="Nuevo" status="info" />}
                {p.onSale && <Badge label="En Oferta" status="warning" />}
                <Badge label={p.category} status="neutral" />
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default App;