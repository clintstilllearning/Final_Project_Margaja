-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: ricemill_db
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `farmer`
--

DROP TABLE IF EXISTS `farmer`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `farmer` (
  `farmer_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `contact_no` varchar(255) DEFAULT NULL,
  `address` text,
  PRIMARY KEY (`farmer_id`)
) ENGINE=InnoDB AUTO_INCREMENT=53 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `farmer`
--

LOCK TABLES `farmer` WRITE;
/*!40000 ALTER TABLE `farmer` DISABLE KEYS */;
INSERT INTO `farmer` VALUES (2,'bogs','096546587','Villa'),(4,'Juan Dela Cruz','09171234567','Barangay San Isidro'),(5,'Maria Santos','09181234567','Barangay Mabini'),(6,'Pedro Reyes','09191234567',' Barangay Maligaya'),(7,' Ana Lopez','09201234567','Barangay Sta. Cruz'),(8,'Jose Garcia','09211234567','Barangay San Roque'),(9,'Luisa Mendoza','09221234567',' Barangay San Jose'),(10,'Carlos Ramos','09231234567','Barangay Bagong Silang'),(11,' Elena Torres','09241234567','Barangay Poblacion'),(12,'Roberto Flores','09251234567','Barangay San Miguel'),(13,'Teresa Navarro','09261234567','Barangay San Antonio'),(14,'Manuel Aquino','09271234567','Barangay Del Pilar'),(15,'Rosa Castillo','09281234567','Barangay San Vicente'),(16,'Antonio Bautista','09291234567','Barangay San Rafael'),(17,'Carmen Salazar','09301234567','Barangay San Pedro'),(18,'Ricardo Dominguez',' 09311234567',' Barangay San Nicolas'),(19,'Patricia Vargas','09321234567','Barangay San Andres'),(20,'Fernando Ortega','09331234567','Barangay Santo Niño'),(21,'Gloria Herrera',' 09341234567',' Barangay San Juan'),(22,' Victor Molina','09351234567','Barangay San Agustin'),(23,'Lourdes Castro','09361234567',' Barangay San Isidro II'),(24,'Ernesto Delgado','09371234567','Barangay Santa Lucia'),(25,'Beatriz Rios','09381234567','Barangay San Mateo'),(26,'Alberto Cruz',' 09391234567','Barangay San Marcos'),(27,'Sonia Gutierrez',' 09401234567','Barangay San Lorenzo'),(28,'Mario Chavez','09411234567','Barangay San Francisco'),(29,'Alicia Pineda','09421234567','Barangay San Guillermo'),(30,'Hector Cabrera',' 09431234567','Barangay San Felipe'),(31,' Julia Miranda','09441234567','Barangay San Joaquin'),(32,'Estrella Fajardo','09461234567','Barangay San Carlos'),(33,' Ruben Alonzo',' 09471234567','Barangay San Luis'),(34,'Maribel Natividad','09481234567','Barangay San Diego'),(35,'Noel Evangelista','09491234567','Barangay San Bartolome'),(36,'Celia Robles','09501234567','Barangay San Fernando'),(37,'Edgar Villanueva','09511234567','Barangay San Vicente Norte'),(38,'Imelda Rosales','09521234567','Barangay San Vicente Sur'),(39,'Rolando Espiritu',' 09531234567',' Barangay San Pedro II'),(40,'Lorna Zamora','09541234567','Barangay San Jose West'),(41,' Gilberto Ocampo','09551234567','Barangay San Jose East'),(42,'Nena Balagtas','09561234567',' Barangay San Pablo'),(43,'Oscar Valdez','09571234567','Barangay San Ramon'),(44,'Fe Angeles','09581234567','Barangay San Isidro III'),(45,'Renato Padilla','09591234567','Barangay San Andres Bukid'),(46,' Corazon Lim',' 09601234567','Barangay San Roque II'),(47,'Dante Mercado','09611234567','Barangay San Antonio Valley'),(48,'Myrna Sy','09621234567','Barangay San Miguel Heights'),(49,'Arturo Chua','09631234567','Barangay San Juan Central'),(50,'Leticia Go','09641234567','Barangay San Lorenzo Ruiz'),(51,' Benny Tan','09651234567','Barangay San Nicolas Proper'),(52,' Hazel Uy',' 09661234567',' Barangay San Pedro Heights');
/*!40000 ALTER TABLE `farmer` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-12 15:33:35
