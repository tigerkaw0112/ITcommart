-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 07, 2025 at 10:32 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `it_shop_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `cart_items`
--

CREATE TABLE `cart_items` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `image_url` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `slug`, `image_url`, `created_at`) VALUES
(1, 'Mouse', 'mouse', NULL, '2025-12-07 16:51:22'),
(2, 'Monitor', 'monitor', NULL, '2025-12-07 16:51:22'),
(3, 'RAM', 'ram', NULL, '2025-12-07 16:51:22'),
(4, 'VGA', 'vga', NULL, '2025-12-07 16:51:22'),
(5, 'CPU', 'cpu', NULL, '2025-12-07 16:51:22');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `status` enum('pending','paid','shipped','cancelled') DEFAULT 'pending',
  `shipping_address` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `total_price`, `status`, `shipping_address`, `created_at`) VALUES
(1, 1, 4990.00, 'pending', 'กรุงเทพมหานคร (ข้อมูลจำลอง)', '2025-12-07 17:44:19'),
(2, 1, 21980.00, 'pending', 'กรุงเทพมหานคร (ข้อมูลจำลอง)', '2025-12-07 17:44:28'),
(3, 1, 20960.00, 'pending', 'กรุงเทพมหานคร (ข้อมูลจำลอง)', '2025-12-07 17:50:25'),
(4, 1, 96910.00, 'pending', 'กรุงเทพมหานคร (ข้อมูลจำลอง)', '2025-12-07 17:55:11'),
(5, 1, 39970.00, 'pending', 'กรุงเทพมหานคร (ข้อมูลจำลอง)', '2025-12-07 18:02:32'),
(6, 1, 4990.00, 'pending', 'กรุงเทพมหานคร (ข้อมูลจำลอง)', '2025-12-07 18:14:42'),
(7, 2, 22980.00, 'pending', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 18:31:35'),
(8, 2, 76330.00, 'pending', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 19:50:27'),
(9, 2, 19900.00, 'pending', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 19:59:35'),
(10, 2, 5620.00, 'pending', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 20:14:07'),
(11, 2, 20040.00, 'pending', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 20:38:09'),
(12, 2, 66160.00, 'paid', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 20:41:29'),
(13, 2, 21420.00, 'paid', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 20:59:08'),
(14, 2, 18580.00, 'pending', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 21:07:36'),
(15, 2, 5620.00, 'pending', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 21:11:10'),
(16, 2, 18010.00, 'pending', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 21:15:24'),
(17, 2, 5620.00, 'pending', 'ที่อยู่ตามทะเบียนบ้าน (User ID: 2)', '2025-12-07 21:22:04');

-- --------------------------------------------------------

--
-- Table structure for table `order_details`
--

CREATE TABLE `order_details` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price_at_purchase` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order_details`
--

INSERT INTO `order_details` (`id`, `order_id`, `product_id`, `quantity`, `price_at_purchase`) VALUES
(1, 1, 1, 1, 4990.00),
(2, 2, 1, 1, 4990.00),
(3, 2, 3, 1, 16990.00),
(4, 3, 1, 3, 4990.00),
(5, 3, 2, 1, 5990.00),
(6, 4, 1, 1, 4990.00),
(7, 4, 2, 4, 5990.00),
(8, 4, 3, 4, 16990.00),
(9, 5, 2, 1, 5990.00),
(10, 5, 3, 2, 16990.00),
(11, 6, 1, 1, 4990.00),
(12, 7, 2, 1, 5990.00),
(13, 7, 3, 1, 16990.00),
(14, 8, 4, 3, 5620.00),
(15, 8, 3, 1, 16990.00),
(16, 8, 2, 1, 5990.00),
(17, 8, 5, 1, 1590.00),
(18, 8, 10, 1, 34900.00),
(19, 9, 13, 1, 19900.00),
(20, 10, 4, 1, 5620.00),
(21, 11, 5, 2, 1590.00),
(22, 11, 4, 3, 5620.00),
(23, 12, 3, 2, 16990.00),
(24, 12, 7, 1, 2990.00),
(25, 12, 14, 2, 5200.00),
(26, 12, 18, 1, 3890.00),
(27, 12, 28, 1, 14900.00),
(28, 13, 27, 2, 7900.00),
(29, 13, 4, 1, 5620.00),
(30, 14, 5, 1, 1590.00),
(31, 14, 3, 1, 16990.00),
(32, 15, 4, 1, 5620.00),
(33, 16, 4, 2, 5620.00),
(34, 16, 8, 1, 2190.00),
(35, 16, 19, 2, 2290.00),
(36, 17, 4, 1, 5620.00);

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `category_id` int(11) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `stock` int(11) DEFAULT 0,
  `image_url` text DEFAULT NULL,
  `specifications` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`specifications`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `category_id`, `name`, `description`, `price`, `stock`, `image_url`, `specifications`, `created_at`) VALUES
(1, 1, 'Logitech G Pro X Superlight', NULL, 4990.00, 50, 'https://res.cloudinary.com/itcity-production/image/upload/f_jpg,q_80/v1707497259/product/product-master/lmrd6joe5gysvmfgzxa1.jpg', '{\n    \"type\": \"Wireless Mouse\", \n    \"sensor\": \"HERO 25K\", \n    \"dpi\": \"100 - 25,600 DPI\", \n    \"weight\": \"63 g\", \n    \"battery_life\": \"70 Hours\"\n}', '2025-12-07 16:51:22'),
(2, 2, 'ViewSonic VA2762-4K', NULL, 5990.00, 20, 'https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/products145766_800.jpg', '{\n    \"screen_size\": \"24 inch\", \n    \"resolution\": \"1920 x 1080 (FHD)\", \n    \"panel_type\": \"VA\", \n    \"refresh_rate\": \"165Hz\", \n    \"response_time\": \"1ms (MPRT)\"\n}', '2025-12-07 16:51:22'),
(3, 4, 'MSI GeForce RTX 5060 Ti', NULL, 16990.00, 10, 'https://www.jib.co.th/img_master/product/original/2025052416245276995_1.jpg', '{\r\n    \"chipset\": \"NVIDIA GeForce RTX 4060\", \r\n    \"memory\": \"8GB GDDR6\", \r\n    \"interface\": \"PCIe 4.0 x8\", \r\n    \"psu_recommend\": \"450W\"\r\n}', '2025-12-07 16:51:22'),
(4, 3, 'rx 9070 xt', '10000', 5620.00, 10, 'https://www.jib.co.th/img_master/product/original/2025030611182274901_1.jpg', '{}', '2025-12-07 18:40:30'),
(5, 1, 'Logitech G502 Hero', 'เมาส์เกมมิ่งยอดฮิต ปรับน้ำหนักได้ แม่นยำสูง', 1590.00, 50, 'https://www.jib.co.th/img_master/product/original/2022113016101232312_1.png', '{ \"type\": \"Wired\", \"sensor\": \"HERO 25K\", \"dpi\": \"100 - 25,600\", \"buttons\": \"11 Programmable\", \"weight\": \"121 g (adjustable)\" }', '2025-12-07 19:03:28'),
(6, 1, 'Razer DeathAdder V3 Pro', 'เมาส์ไร้สายทรง Ergonomic น้ำหนักเบาพิเศษ', 4990.00, 20, 'https://www.jib.co.th/img_master/product/original/2022102808411156002_1.jpg', '{ \"type\": \"Wireless\", \"sensor\": \"Focus Pro 30K\", \"dpi\": \"30,000\", \"battery_life\": \"90 Hours\", \"weight\": \"63 g\" }', '2025-12-07 19:03:28'),
(7, 1, 'SteelSeries Aerox 3 Wireless', 'ดีไซน์รังผึ้ง (Honeycomb) กันน้ำกันฝุ่น IP54', 2990.00, 30, 'https://www.jib.co.th/img_master/product/original/2024102215550071514_1.jpg', '{ \"type\": \"Wireless\", \"sensor\": \"TrueMove Air\", \"dpi\": \"18,000\", \"battery_life\": \"200 Hours\", \"weight\": \"66 g\" }', '2025-12-07 19:03:28'),
(8, 1, 'Zowie EC2-C', 'เมาส์ eSports ทรงถนัดมือ สำหรับ FPS โดยเฉพาะ', 2190.00, 15, 'https://www.jib.co.th/img_master/product/original/2022070709272054147_1.jpg', '{ \"type\": \"Wired\", \"sensor\": \"3360\", \"dpi\": \"400 / 800 / 1600 / 3200\", \"report_rate\": \"125 / 500 / 1000 Hz\", \"weight\": \"73 g\" }', '2025-12-07 19:03:28'),
(9, 1, 'HyperX Pulsefire Haste 2', 'น้ำหนักเบาเพียง 53 กรัม ตอบสนองไว 8000Hz', 1490.00, 40, 'https://row.hyperx.com/cdn/shop/products/hyperx_pulsefire_haste_2_white_1_main.jpg?v=1680540394', '{ \"type\": \"Wired\", \"sensor\": \"HyperX 26K\", \"dpi\": \"26,000\", \"polling_rate\": \"8000 Hz\", \"weight\": \"53 g\" }', '2025-12-07 19:03:28'),
(10, 2, 'LG UltraGear 27GR95QE-B', 'จอ OLED 240Hz ภาพสวยสมจริง ดำสนิท', 34900.00, 5, 'https://media-cdn.bnn.in.th/338699/lg-ultragear-27gr95qe-b-oled-2k-1-square_medium.jpg', '{ \"screen_size\": \"27 inch\", \"resolution\": \"2560 x 1440 (2K)\", \"panel_type\": \"OLED\", \"refresh_rate\": \"240Hz\", \"response_time\": \"0.03ms (GtG)\" }', '2025-12-07 19:03:28'),
(11, 2, 'Dell Alienware AW2523HF', 'จอ 360Hz ลื่นไหลที่สุดสำหรับสายแข่ง FPS', 18900.00, 10, 'https://www.jib.co.th/img_master/product/original/20220923102528_55269_352_1.jpg', '{ \"screen_size\": \"24.5 inch\", \"resolution\": \"1920 x 1080 (FHD)\", \"panel_type\": \"Fast IPS\", \"refresh_rate\": \"360Hz\", \"response_time\": \"0.5ms\" }', '2025-12-07 19:03:28'),
(12, 2, 'Samsung Odyssey G7', 'จอโค้ง 1000R โอบรับสายตา ภาพคมชัดระดับ 2K', 16500.00, 12, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLJrdDn8vUJukevzpBzzUuDUdHZ85G0AKfng&s', '{ \"screen_size\": \"32 inch\", \"resolution\": \"2560 x 1440 (2K)\", \"panel_type\": \"VA Curved\", \"refresh_rate\": \"240Hz\", \"response_time\": \"1ms\" }', '2025-12-07 19:03:28'),
(13, 2, 'BenQ ZOWIE XL2546K', 'จอมาตรฐาน eSports มาพร้อม DyAc+ ลดภาพเบลอ', 19900.00, 20, 'https://www.jib.co.th/img_master/product/original/20221108092921_56106_352_1.jpg', '{ \"screen_size\": \"24.5 inch\", \"resolution\": \"1920 x 1080 (FHD)\", \"panel_type\": \"TN\", \"refresh_rate\": \"240Hz\", \"response_time\": \"0.5ms\" }', '2025-12-07 19:03:28'),
(14, 2, 'AOC Gaming 24G2SP', 'จอคุ้มค่า ขอบบาง สีตรง 165Hz', 5200.00, 40, 'https://mmd-aoc2.oss-cn-hongkong.aliyuncs.com/Products/Monitors/G%20Line/G2/24G2SP/24G2SP_F.png', '{ \"screen_size\": \"23.8 inch\", \"resolution\": \"1920 x 1080 (FHD)\", \"panel_type\": \"IPS\", \"refresh_rate\": \"165Hz\", \"response_time\": \"1ms (MPRT)\" }', '2025-12-07 19:03:28'),
(15, 3, 'Kingston Fury Beast DDR5', 'แรม DDR5 รุ่นมาตรฐาน เสถียรและทนทาน', 2590.00, 50, 'https://static.computeandmore.com/large_images/feda5225-dc17-4186-99a9-c4e6da3090b1.jpg', '{ \"memory_type\": \"DDR5\", \"capacity\": \"16GB (8GBx2)\", \"bus_speed\": \"5200 MHz\", \"latency\": \"CL40\", \"voltage\": \"1.25V\" }', '2025-12-07 19:03:28'),
(16, 3, 'Corsair Vengeance RGB', 'แรมไฟสวย ปรับแต่งผ่าน iCUE ได้ละเอียด', 4290.00, 25, 'https://www.jib.co.th/img_master/product/original/2021013018083745101_1.jpg', '{ \"memory_type\": \"DDR5\", \"capacity\": \"32GB (16GBx2)\", \"bus_speed\": \"6000 MHz\", \"latency\": \"CL36\", \"lighting\": \"RGB\" }', '2025-12-07 19:03:28'),
(17, 3, 'G.SKILL Trident Z5 Neo', 'ออกแบบมาเพื่อ AMD Ryzen 7000 Series โดยเฉพาะ', 5500.00, 15, 'https://www.jib.co.th/img_master/product/original/2023122115543064404_1.jpg', '{ \"memory_type\": \"DDR5\", \"capacity\": \"32GB (16GBx2)\", \"bus_speed\": \"6000 MHz\", \"latency\": \"CL30\", \"feature\": \"AMD EXPO Support\" }', '2025-12-07 19:03:28'),
(18, 3, 'TeamGroup T-Force Delta RGB', 'ดีไซน์ปีกนก มุมมองไฟกว้าง 120 องศา', 3890.00, 30, 'https://images.teamgroupinc.com/products/memory/u-dimm/ddr4/delta-rgb/black/dual_01.jpg', '{ \"memory_type\": \"DDR5\", \"capacity\": \"32GB (16GBx2)\", \"bus_speed\": \"5600 MHz\", \"latency\": \"CL32\", \"lighting\": \"RGB\" }', '2025-12-07 19:03:28'),
(19, 3, 'ADATA XPG Lancer Blade', 'ฮีทซิงค์ทรงเตี้ย ใส่กับซิงค์ลมใหญ่ได้สบาย', 2290.00, 40, 'https://www.jib.co.th/img_master/product/original/2025103009065881201_1.jpg', '{ \"memory_type\": \"DDR5\", \"capacity\": \"16GB (8GBx2)\", \"bus_speed\": \"5200 MHz\", \"latency\": \"CL38\", \"profile\": \"XMP 3.0 / EXPO\" }', '2025-12-07 19:03:28'),
(20, 4, 'Gigabyte GeForce RTX 4070 WINDFORCE', 'การ์ดจอระดับกลาง-สูง เล่นเกม 2K ลื่นๆ', 23900.00, 10, 'https://www.jib.co.th/img_master/product/original/2023041813104258918_1.jpg', '{ \"chipset\": \"NVIDIA GeForce RTX 4070\", \"memory\": \"12GB GDDR6X\", \"interface\": \"PCIe 4.0\", \"psu_recommend\": \"650W\" }', '2025-12-07 19:03:28'),
(21, 4, 'ASUS ROG Strix RTX 4090 OC', 'ตัวท็อปสุด แรงที่สุด เย็นที่สุด', 78900.00, 3, 'https://notebookspec.com/storage/pc-vga/1928-1.png', '{ \"chipset\": \"NVIDIA GeForce RTX 4090\", \"memory\": \"24GB GDDR6X\", \"interface\": \"PCIe 4.0\", \"psu_recommend\": \"1000W\" }', '2025-12-07 19:03:28'),
(22, 4, 'Zotac Gaming RTX 3060 Twin Edge', 'รุ่นยอดนิยม ราคาประหยัด เล่นได้ทุกเกม', 9900.00, 40, 'https://www.jib.co.th/img_master/product/original/2021092108525748721_1.PNG', '{ \"chipset\": \"NVIDIA GeForce RTX 3060\", \"memory\": \"12GB GDDR6\", \"interface\": \"PCIe 4.0\", \"psu_recommend\": \"550W\" }', '2025-12-07 19:03:28'),
(23, 4, 'MSI Radeon RX 7800 XT GAMING X', 'คู่แข่ง RTX 4070 ที่ให้ VRAM มาเยอะกว่า', 20500.00, 8, 'https://www.jib.co.th/img_master/product/original/2023121514573464241_1.jpg', '{ \"chipset\": \"AMD Radeon RX 7800 XT\", \"memory\": \"16GB GDDR6\", \"interface\": \"PCIe 4.0\", \"psu_recommend\": \"700W\" }', '2025-12-07 19:03:28'),
(24, 4, 'Galax RTX 4060 Ti 1-Click OC', 'ขนาดกะทัดรัด สำหรับเคสเล็ก 1080p Ultra', 14500.00, 25, 'https://img.advice.co.th/images_nas/pic_product4/A0151464/A0151464OK_BIG_1.jpg', '{ \"chipset\": \"NVIDIA GeForce RTX 4060 Ti\", \"memory\": \"8GB GDDR6\", \"interface\": \"PCIe 4.0 x8\", \"psu_recommend\": \"550W\" }', '2025-12-07 19:03:28'),
(25, 5, 'Intel Core i5-13500', 'ขวัญใจคนทำงานและเกมเมอร์ คุ้มค่าที่สุด', 8900.00, 30, 'https://www.jib.co.th/img_master/product/original/2022122610182056974_1.jpg', '{ \"socket\": \"LGA1700\", \"cores\": \"14 (6P+8E)\", \"threads\": \"20\", \"base_clock\": \"2.5 GHz\", \"turbo_boost\": \"4.8 GHz\" }', '2025-12-07 19:03:28'),
(26, 5, 'Intel Core i9-14900K', 'พี่ใหญ่เจน 14 เร็วแรงทะลุนรก', 24500.00, 5, 'https://www.jib.co.th/img_master/product/original/2023101615262063040_1.png', '{ \"socket\": \"LGA1700\", \"cores\": \"24 (8P+16E)\", \"threads\": \"32\", \"base_clock\": \"3.2 GHz\", \"turbo_boost\": \"6.0 GHz\" }', '2025-12-07 19:03:28'),
(27, 5, 'AMD Ryzen 5 7600X', 'ซีพียูเกมมิ่งระดับเริ่มต้นของเจนใหม่ แรงเกินราคา', 7900.00, 20, 'https://www.jib.co.th/img_master/product/original/2022092611052955401_1.jpg', '{ \"socket\": \"AM5\", \"cores\": \"6\", \"threads\": \"12\", \"base_clock\": \"4.7 GHz\", \"turbo_boost\": \"5.3 GHz\" }', '2025-12-07 19:03:28'),
(28, 5, 'AMD Ryzen 7 7800X3D', 'The Best Gaming CPU ด้วยเทคโนโลยี 3D V-Cache', 14900.00, 15, 'https://media-cdn.bnn.in.th/483045/amd-ryzen7-7800x3d-2025.jpg', '{ \"socket\": \"AM5\", \"cores\": \"8\", \"threads\": \"16\", \"base_clock\": \"4.2 GHz\", \"turbo_boost\": \"5.0 GHz\", \"cache\": \"96MB L3\" }', '2025-12-07 19:03:28'),
(29, 5, 'Intel Core i7-12700K', 'รุ่นเก่าแต่ยังเก๋า แรงเหลือเฟือสำหรับทุกงาน', 11500.00, 10, 'https://www.jib.co.th/img_master/product/original/2021102715324149470_1.png', '{ \"socket\": \"LGA1700\", \"cores\": \"12 (8P+4E)\", \"threads\": \"20\", \"base_clock\": \"3.6 GHz\", \"turbo_boost\": \"5.0 GHz\" }', '2025-12-07 19:03:28');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password_hash`, `role`, `created_at`) VALUES
(1, 'testuser', 'test@example.com', 'hashed_password', 'user', '2025-12-07 17:34:22'),
(2, 'sora', 'sora@gmail.com', '123456', 'user', '2025-12-07 18:15:40'),
(3, 'admin', 'pe@gmail.com', '1234567', 'user', '2025-12-07 21:24:56');

-- --------------------------------------------------------

--
-- Table structure for table `wishlists`
--

CREATE TABLE `wishlists` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cart_items`
--
ALTER TABLE `cart_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `order_details`
--
ALTER TABLE `order_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `wishlists`
--
ALTER TABLE `wishlists`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cart_items`
--
ALTER TABLE `cart_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=45;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `order_details`
--
ALTER TABLE `order_details`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `wishlists`
--
ALTER TABLE `wishlists`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `cart_items`
--
ALTER TABLE `cart_items`
  ADD CONSTRAINT `cart_items_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cart_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `order_details`
--
ALTER TABLE `order_details`
  ADD CONSTRAINT `order_details_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_details_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `wishlists`
--
ALTER TABLE `wishlists`
  ADD CONSTRAINT `wishlists_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `wishlists_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
