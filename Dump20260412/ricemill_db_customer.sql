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
-- Table structure for table `customer`
--

DROP TABLE IF EXISTS `customer`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `customer` (
  `customer_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `contact_no` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`customer_id`)
) ENGINE=InnoDB AUTO_INCREMENT=43 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `customer`
--

LOCK TABLES `customer` WRITE;
/*!40000 ALTER TABLE `customer` DISABLE KEYS */;
INSERT INTO `customer` VALUES (11,'James','09097897895'),(12,'Clint','09634556465'),(13,'Rajesh Kumar','9876543210'),(14,'Suresh Patel','9823456712'),(15,'Amit Sharma','9812345678'),(16,'Ramesh Gupta','9898765432'),(17,'Mohan Singh','9845671230'),(18,'Sunil Verma','9834567891'),(19,'Deepak Yadav','9871234560'),(20,'Anil Joshi','9821345678'),(21,'Vijay Mehta','9817654320'),(22,'Ravi Desai','9891234567'),(23,'Kiran Reddy','9843215678'),(24,'Prakash Nair','9832104567'),(25,'Manoj Tiwari','9876541230'),(26,'Ashok Das','9825674310'),(27,'Pankaj Mishra','9810987654'),(28,'Sanjay Roy','9890123456'),(29,'Ajay Choudhary','9840987651'),(30,'Naresh Jain','9834561209'),(31,'Raju Pillai','9876501234'),(32,'Harish Iyer','9823014567'),(33,'Gopal Krishna','9814567890'),(34,'Dinesh Shetty','9895671234'),(35,'Mahesh Babu','9847890123'),(36,'Shyam Lal','9835678901'),(37,'Nitin Agarwal','9873456120'),(38,'Rohit Saxena','9824567012'),(39,'Tarun Kapoor','9816782345'),(40,'Vivek Dubey','9896781230'),(41,'Kunal Arora','9842345671'),(42,'Sandeep Bansal','9839012456');
/*!40000 ALTER TABLE `customer` ENABLE KEYS */;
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
