-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 14-08-2026 a las 02:51:01
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `restaurante`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `administradores`
--

CREATE TABLE `administradores` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `usuario` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `administradores`
--

INSERT INTO `administradores` (`id`, `usuario`, `password`, `created_at`, `updated_at`) VALUES
(1, 'admin', '$2y$12$JPHc9S7AExt/B8qrWF3tPeEoREH2SoE3A0/16lkTiKsJgVBh3wV1i', '2026-08-02 23:13:11', '2026-08-02 23:13:11');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `tipo` varchar(20) NOT NULL DEFAULT 'plato',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`id`, `nombre`, `tipo`, `created_at`, `updated_at`) VALUES
(1, 'Entradas', 'plato', '2026-08-02 23:25:06', '2026-08-02 23:25:06'),
(2, 'Carnes', 'plato', '2026-08-02 23:25:06', '2026-08-02 23:25:06'),
(3, 'Pescados y Mariscos', 'plato', '2026-08-02 23:25:06', '2026-08-02 23:25:06'),
(4, 'Pastas', 'plato', '2026-08-02 23:25:06', '2026-08-02 23:25:06'),
(5, 'Postres', 'plato', '2026-08-02 23:25:06', '2026-08-02 23:25:06'),
(6, 'Cocteles', 'bebida', '2026-08-02 23:25:06', '2026-08-02 23:25:06'),
(7, 'Vinos', 'bebida', '2026-08-02 23:25:06', '2026-08-02 23:25:06'),
(8, 'Bebidas', 'bebida', '2026-08-02 23:25:06', '2026-08-02 23:25:06'),
(9, 'Cafés y Tés', 'bebida', '2026-08-02 23:25:06', '2026-08-02 23:25:06');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mesas`
--

CREATE TABLE `mesas` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `numero` varchar(10) NOT NULL,
  `zona` varchar(50) NOT NULL,
  `capacidad` int(11) NOT NULL,
  `estado` varchar(20) NOT NULL DEFAULT 'Libre',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `mesas`
--

INSERT INTO `mesas` (`id`, `numero`, `zona`, `capacidad`, `estado`, `created_at`, `updated_at`) VALUES
(1, '01', 'Terraza', 6, 'Reserva', '2026-08-02 23:25:12', '2026-08-07 00:54:27'),
(2, '02', 'Terraza', 5, 'Libre', '2026-08-02 23:25:12', '2026-08-13 01:36:07'),
(3, '03', 'Terraza', 2, 'Reserva', '2026-08-02 23:25:12', '2026-08-08 10:43:00'),
(4, '04', 'Terraza', 7, 'Fuera de Servicio', '2026-08-02 23:25:12', '2026-08-08 05:15:33'),
(5, '05', 'Terraza', 4, 'Fuera de Servicio', '2026-08-02 23:25:12', '2026-08-14 00:45:21'),
(6, '06', 'Terraza', 5, 'Fuera de Servicio', '2026-08-02 23:25:12', '2026-08-12 05:33:15'),
(7, '07', 'Terraza', 6, 'Libre', '2026-08-02 23:25:12', '2026-08-02 23:25:12'),
(8, '08', 'Terraza', 8, 'Libre', '2026-08-02 23:25:12', '2026-08-02 23:25:12'),
(9, '01', 'Salon Principal', 8, 'Libre', '2026-08-02 23:25:12', '2026-08-02 23:25:12'),
(10, '02', 'Salon Principal', 3, 'Libre', '2026-08-02 23:25:12', '2026-08-02 23:25:12'),
(11, '03', 'Salon Principal', 8, 'Libre', '2026-08-02 23:25:12', '2026-08-02 23:25:12'),
(12, '04', 'Salon Principal', 2, 'Libre', '2026-08-02 23:25:12', '2026-08-02 23:25:12'),
(13, '01', 'Bar', 7, 'Fuera de Servicio', '2026-08-02 23:25:12', '2026-08-08 06:17:22'),
(14, '02', 'Bar', 2, 'Ocupada', '2026-08-02 23:25:12', '2026-08-12 20:49:58'),
(15, '03', 'Bar', 3, 'Libre', '2026-08-02 23:25:12', '2026-08-02 23:25:12'),
(17, '09', 'Terraza', 2, 'Libre', '2026-08-05 05:39:34', '2026-08-05 05:39:34'),
(21, '10', 'Terraza', 2, 'Libre', '2026-08-08 05:39:01', '2026-08-08 05:39:01'),
(22, '04', 'Bar', 2, 'Libre', '2026-08-08 06:17:14', '2026-08-08 06:17:14'),
(23, '05', 'Bar', 2, 'Libre', '2026-08-08 07:07:14', '2026-08-08 07:07:14');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_08_02_173753_create_categorias_table', 2),
(5, '2026_08_02_173800_create_platos_table', 2),
(6, '2026_08_02_173805_create_mesas_table', 2),
(7, '2026_08_02_173810_create_reservas_table', 2),
(8, '2026_08_02_173814_create_administradors_table', 2),
(9, '2026_08_02_190150_create_personal_access_tokens_table', 3),
(10, '2026_08_10_033216_add_ip_address_to_reservas_table', 4),
(11, '2026_08_10_035714_add_ip_address_to_reservas_table', 5);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(72, 'App\\Models\\Administrador', 1, 'admin-token', 'ddcbcaa4e466a9650f256e097c8903725e1d71872767c3282486fd4078b83556', '[\"*\"]', NULL, NULL, '2026-08-14 00:44:57', '2026-08-14 00:44:57');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `platos`
--

CREATE TABLE `platos` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `categoria_id` bigint(20) UNSIGNED NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `costo` decimal(8,2) NOT NULL,
  `estado` varchar(20) NOT NULL DEFAULT 'Disponible',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `platos`
--

INSERT INTO `platos` (`id`, `categoria_id`, `nombre`, `costo`, `estado`, `created_at`, `updated_at`) VALUES
(1, 1, 'Carpaccio de Res', 18.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-13 02:10:08'),
(2, 1, 'Bruschetta Italiana', 15.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(3, 1, 'Ceviche Clasico Peruano', 20.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(5, 1, 'Gyozas Japonesas', 17.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(6, 1, 'Foie Gras con Compota de Higos', 18.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(7, 2, 'Filete Mignon', 42.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(8, 2, 'Rack de Cordero', 46.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(9, 2, 'Wagyu A5 a la Parrilla', 95.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(10, 2, 'Costillas BBQ Premium', 38.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(11, 3, 'Salmon Noruego', 38.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(12, 3, 'Langosta a la Mantequilla', 65.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(13, 3, 'Pulpo a la Parrilla', 36.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(14, 4, 'Fettuccine Alfredo', 28.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(15, 4, 'Spaghetti Frutti di Mare', 34.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(16, 4, 'Lasana Tradicional', 30.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(17, 5, 'Tiramisu Italiano', 12.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(18, 5, 'Creme Brulee', 13.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(19, 5, 'Cheesecake de Frutos Rojos', 11.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(20, 5, 'Fondant de Chocolate', 14.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(21, 5, 'Mochi Japones', 10.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(22, 5, 'Baklava', 12.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(23, 6, 'Pisco Sour', 15.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(24, 6, 'Martini Dry', 17.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(25, 6, 'Negroni', 16.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(26, 6, 'Mojito Clasico', 14.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(27, 6, 'Old Fashioned', 18.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(28, 6, 'Moscow Mule', 16.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(29, 7, 'Cabernet Sauvignon Reserva', 85.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(30, 7, 'Chardonnay Premium', 75.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(31, 7, 'Malbec Gran Reserva', 80.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(32, 7, 'Champagne Brut', 120.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(33, 8, 'Limonada de Hierbabuena', 8.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(34, 8, 'Maracuya Frozen', 9.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(35, 8, 'Jugo Tropical', 9.00, 'Disponible', '2026-08-05 05:23:32', '2026-08-05 05:23:32'),
(39, 1, 'Burrata con Tomates Cherry', 19.00, 'Disponible', '2026-08-05 05:24:12', '2026-08-05 05:24:12'),
(68, 8, 'Limonada de Hierbabuena', 8.00, 'Disponible', '2026-08-05 05:24:12', '2026-08-05 05:24:12'),
(71, 9, 'Espresso Italiano', 6.00, 'Disponible', '2026-08-05 05:24:12', '2026-08-05 05:24:12'),
(72, 9, 'Chocolate Caliente Belga', 8.00, 'Disponible', '2026-08-05 05:24:12', '2026-08-05 05:24:12'),
(73, 9, 'Te Premium', 6.00, 'Disponible', '2026-08-05 05:24:12', '2026-08-05 05:24:12'),
(76, 5, 'gelatina', 5.00, 'Agotado', '2026-08-05 05:29:50', '2026-08-14 00:44:40'),
(81, 2, 'pollo', 2.00, 'Disponible', '2026-08-08 06:16:34', '2026-08-08 06:16:34'),
(82, 9, 'te quelito', 3.00, 'Disponible', '2026-08-09 19:46:30', '2026-08-09 19:46:30'),
(83, 5, 'el nuevo', 12.00, 'Disponible', '2026-08-13 02:04:24', '2026-08-13 02:04:24');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reservas`
--

CREATE TABLE `reservas` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `mesa_id` bigint(20) UNSIGNED NOT NULL,
  `cliente_nombre` varchar(100) NOT NULL,
  `cliente_correo` varchar(100) NOT NULL,
  `cliente_telefono` varchar(20) NOT NULL,
  `fecha` date NOT NULL,
  `hora` time NOT NULL,
  `personas` int(11) NOT NULL,
  `estado` varchar(20) NOT NULL DEFAULT 'Pendiente',
  `ip_address` varchar(45) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `reservas`
--

INSERT INTO `reservas` (`id`, `mesa_id`, `cliente_nombre`, `cliente_correo`, `cliente_telefono`, `fecha`, `hora`, `personas`, `estado`, `ip_address`, `created_at`, `updated_at`) VALUES
(47, 1, 'Jogeiber Cardona', 'jogeiber12@gmail.com', '960466754', '2026-08-14', '13:00:00', 2, 'Cancelada', NULL, '2026-08-12 00:35:37', '2026-08-12 00:37:31'),
(48, 7, 'nayeli Roman', 'puerta123@gmail.com', '953468521', '2026-08-14', '15:30:00', 2, 'Confirmada', '::1', '2026-08-12 00:36:53', '2026-08-12 00:57:01'),
(49, 1, 'jeferson gutierritos', 'alo@gmail.com', '159456357', '2026-08-11', '23:00:00', 3, 'Pendiente', NULL, '2026-08-12 01:02:29', '2026-08-12 01:03:12'),
(50, 1, 'adqd', 'dqqd@adze', '26846845', '2026-08-11', '20:30:00', 3, 'Pendiente', NULL, '2026-08-12 01:06:26', '2026-08-12 01:06:26'),
(51, 1, 'arturito', 'art@gmail.com', '159753456', '2026-08-12', '12:00:00', 2, 'Confirmada', NULL, '2026-08-12 05:30:34', '2026-08-12 05:51:29'),
(52, 1, 'penelope', 'pe@gmail.com', '159753789', '2026-08-12', '14:00:00', 2, 'Cancelada', NULL, '2026-08-12 05:31:11', '2026-08-13 02:11:41'),
(53, 1, 'ad', 'hola@gmail.com', '123456789', '2026-08-12', '17:30:00', 2, 'Cancelada', '::1', '2026-08-12 05:47:44', '2026-08-13 03:22:29'),
(54, 2, 'popeye', 'popeye@gmail.com', '159456753', '2026-08-12', '22:30:00', 2, 'Cancelada', NULL, '2026-08-13 01:36:38', '2026-08-13 02:11:55'),
(55, 3, 'renzo', 'renzo@gmail.com', '159745684', '2026-08-12', '22:00:00', 2, 'Confirmada', '::1', '2026-08-13 02:06:23', '2026-08-13 02:11:20'),
(56, 15, 'rosmary', 'rosmary@gmail.com', '456789413', '2026-08-12', '23:30:00', 3, 'Pendiente', '::1', '2026-08-13 02:07:19', '2026-08-13 02:07:19'),
(57, 1, 'jogeiber', 'jogeiber@gmail.com', '123456789', '2026-08-13', '20:00:00', 6, 'Pendiente', '::1', '2026-08-14 00:38:28', '2026-08-14 00:38:28'),
(58, 1, 'nayeli', 'puerta123@gmail.com', '953468521', '2026-08-13', '22:00:00', 2, 'Pendiente', '::1', '2026-08-14 00:39:35', '2026-08-14 00:39:35'),
(59, 7, 'manolo', 'lolo@gmail.com', '953468521', '2026-08-13', '22:00:00', 2, 'Pendiente', '::1', '2026-08-14 00:39:48', '2026-08-14 00:39:48');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Test User', 'test@example.com', '2026-08-02 23:04:59', '$2y$12$OiUNxmAboyIWZLEm6VlONe5nGCm21LBWBD.domv5Ev44it6tc555i', '9HcW7xRvUA', '2026-08-02 23:04:59', '2026-08-02 23:04:59');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `administradores`
--
ALTER TABLE `administradores`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `administradores_usuario_unique` (`usuario`);

--
-- Indices de la tabla `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indices de la tabla `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indices de la tabla `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indices de la tabla `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `mesas`
--
ALTER TABLE `mesas`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indices de la tabla `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indices de la tabla `platos`
--
ALTER TABLE `platos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `platos_categoria_id_foreign` (`categoria_id`);

--
-- Indices de la tabla `reservas`
--
ALTER TABLE `reservas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reservas_mesa_id_foreign` (`mesa_id`);

--
-- Indices de la tabla `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indices de la tabla `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `administradores`
--
ALTER TABLE `administradores`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT de la tabla `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `mesas`
--
ALTER TABLE `mesas`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT de la tabla `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=73;

--
-- AUTO_INCREMENT de la tabla `platos`
--
ALTER TABLE `platos`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=84;

--
-- AUTO_INCREMENT de la tabla `reservas`
--
ALTER TABLE `reservas`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=60;

--
-- AUTO_INCREMENT de la tabla `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `platos`
--
ALTER TABLE `platos`
  ADD CONSTRAINT `platos_categoria_id_foreign` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`);

--
-- Filtros para la tabla `reservas`
--
ALTER TABLE `reservas`
  ADD CONSTRAINT `reservas_mesa_id_foreign` FOREIGN KEY (`mesa_id`) REFERENCES `mesas` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
