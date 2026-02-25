-- Seed shop items with SVG pixel-art data
-- Each item has svg_data containing: layer (render order), paths (SVG path data), colors

-- HATS
insert into public.shop_items (name, description, category, price, rarity, svg_data) values
('Bone Classico', 'Um bone simples e estiloso', 'hat', 15, 'common', '{"layer": 6, "type": "cap", "color": "#3B82F6", "accent": "#2563EB"}'),
('Chapeu de Mago', 'Um chapeu pontudo magico', 'hat', 50, 'rare', '{"layer": 6, "type": "wizard", "color": "#7C3AED", "accent": "#F59E0B"}'),
('Coroa Dourada', 'Uma coroa digna de reis', 'hat', 120, 'epic', '{"layer": 6, "type": "crown", "color": "#F59E0B", "accent": "#EAB308"}'),
('Chapeu Pirata', 'Arrr! Um chapeu de pirata', 'hat', 80, 'rare', '{"layer": 6, "type": "pirate", "color": "#1F2937", "accent": "#F59E0B"}'),
('Auréola', 'Brilha como um anjo', 'hat', 200, 'legendary', '{"layer": 6, "type": "halo", "color": "#FDE68A", "accent": "#FCD34D"}');

-- SHIRTS
insert into public.shop_items (name, description, category, price, rarity, svg_data) values
('Camiseta Vermelha', 'Uma camiseta vermelha basica', 'shirt', 10, 'common', '{"layer": 3, "type": "tshirt", "color": "#EF4444", "accent": "#DC2626"}'),
('Camiseta Azul', 'Uma camiseta azul do dia a dia', 'shirt', 10, 'common', '{"layer": 3, "type": "tshirt", "color": "#3B82F6", "accent": "#2563EB"}'),
('Moletom Verde', 'Um moletom confortavel', 'shirt', 30, 'rare', '{"layer": 3, "type": "hoodie", "color": "#10B981", "accent": "#059669"}'),
('Armadura Dourada', 'Protecao com estilo', 'shirt', 100, 'epic', '{"layer": 3, "type": "armor", "color": "#F59E0B", "accent": "#D97706"}'),
('Capa Mistica', 'Uma capa com poderes misteriosos', 'shirt', 180, 'legendary', '{"layer": 3, "type": "cape", "color": "#7C3AED", "accent": "#6D28D9"}');

-- ACCESSORIES
insert into public.shop_items (name, description, category, price, rarity, svg_data) values
('Oculos Escuros', 'Estilo e protecao', 'accessory', 20, 'common', '{"layer": 5, "type": "sunglasses", "color": "#1F2937", "accent": "#374151"}'),
('Cachecol Vermelho', 'Mantem voce aquecido', 'accessory', 25, 'common', '{"layer": 4, "type": "scarf", "color": "#EF4444", "accent": "#DC2626"}'),
('Colar de Estrela', 'Uma estrela brilhante', 'accessory', 60, 'rare', '{"layer": 4, "type": "necklace", "color": "#F59E0B", "accent": "#FDE68A"}'),
('Asas Angelicais', 'Asas que brilham na luz', 'accessory', 150, 'epic', '{"layer": 1, "type": "wings", "color": "#E0E7FF", "accent": "#C7D2FE"}'),
('Escudo Lendario', 'Um escudo impenetravel', 'accessory', 250, 'legendary', '{"layer": 4, "type": "shield", "color": "#F59E0B", "accent": "#7C3AED"}');

-- FACES
insert into public.shop_items (name, description, category, price, rarity, svg_data) values
('Sorriso Feliz', 'Sempre de bom humor', 'face', 5, 'common', '{"layer": 5, "type": "happy", "color": "#F59E0B", "accent": "#FBBF24"}'),
('Cara de Heroi', 'Determinado a vencer', 'face', 15, 'common', '{"layer": 5, "type": "hero", "color": "#3B82F6", "accent": "#60A5FA"}'),
('Olhos de Gato', 'Olhos felinos misticos', 'face', 40, 'rare', '{"layer": 5, "type": "cat_eyes", "color": "#10B981", "accent": "#34D399"}'),
('Mascara de Ninja', 'Furtivo e misterioso', 'face', 70, 'epic', '{"layer": 5, "type": "ninja_mask", "color": "#1F2937", "accent": "#374151"}'),
('Face Dragao', 'O poder de um dragao', 'face', 200, 'legendary', '{"layer": 5, "type": "dragon", "color": "#EF4444", "accent": "#F59E0B"}');

-- BACKGROUNDS
insert into public.shop_items (name, description, category, price, rarity, svg_data) values
('Fundo Azul', 'Um fundo azul calmo', 'background', 10, 'common', '{"layer": 0, "type": "solid", "color": "#DBEAFE", "accent": "#BFDBFE"}'),
('Fundo Verde', 'Natureza e paz', 'background', 10, 'common', '{"layer": 0, "type": "solid", "color": "#D1FAE5", "accent": "#A7F3D0"}'),
('Por do Sol', 'Cores quentes do entardecer', 'background', 35, 'rare', '{"layer": 0, "type": "gradient", "color": "#FDE68A", "accent": "#F97316"}'),
('Galaxia', 'O universo em suas maos', 'background', 90, 'epic', '{"layer": 0, "type": "gradient", "color": "#1E1B4B", "accent": "#7C3AED"}'),
('Arco-Iris', 'Todas as cores do mundo', 'background', 160, 'legendary', '{"layer": 0, "type": "rainbow", "color": "#EF4444", "accent": "#7C3AED"}');
