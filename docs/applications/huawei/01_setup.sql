-- Huawei data analyst interview practice. Run this whole file first (MySQL 8+ or MariaDB 10.4+).
-- WARNING: it drops and recreates the databases `default`, nethouse and hw_pdf.
DROP DATABASE IF EXISTS `default`;
DROP DATABASE IF EXISTS nethouse;
DROP DATABASE IF EXISTS hw_pdf;
CREATE DATABASE `default`;   -- DEFAULT is a reserved word in MySQL, so it always needs backticks
CREATE DATABASE nethouse;
CREATE DATABASE hw_pdf;

-- ---------- The two tables from the photo ----------
CREATE TABLE `default`.dw_final_user_label_w (
  cgisai VARCHAR(20), msisdn VARCHAR(15), is_robi_user TINYINT,
  user_rat TINYINT, terminal_rat TINYINT, total_traffic_mb INT, stat_date DATE
);
INSERT INTO `default`.dw_final_user_label_w VALUES
('CGI001','880171000001',1,4,5, 500,'2026-12-15'),
('CGI002','880171000002',1,5,5, 800,'2026-12-15'),
('CGI003','880171000003',1,4,4, 300,'2026-12-15'),
('CGI001','880171000004',1,4,5, 250,'2026-12-15'),
('CGI004','880171000005',1,4,5, 700,'2026-12-16'),
('CGI005','880171000006',1,4,5, 400,'2026-12-16'),
('CGI006','880171000007',1,5,5, 900,'2026-12-16'),
('CGI007','880171000008',1,4,5, 600,'2026-12-16'),
('CGI001','880171000009',1,4,5,1200,'2026-12-16'),
('CGI005','880171000010',1,4,5,1100,'2026-12-16'),
('CGI006','880171000011',1,4,5, 950,'2026-12-16'),
('CGI001','880171000012',1,4,5, 850,'2026-12-16'),
('CGI005','880171000013',1,4,5, 750,'2026-12-16'),
('CGI006','880171000014',1,4,5, 650,'2026-12-16'),
('CGI001','880171000015',1,4,5, 550,'2026-12-16');

CREATE TABLE nethouse.dim_loc_cgisai (
  DIVISION_NAME VARCHAR(30), DISTRICT_NAME VARCHAR(30), THANA_NAME VARCHAR(30),
  site_name VARCHAR(20), cell_name VARCHAR(20), cgisai VARCHAR(20)
);
INSERT INTO nethouse.dim_loc_cgisai VALUES
('Dhaka','Dhaka','Gulshan','GUL001','GUL001A','CGI001'),
('Dhaka','Dhaka','Gulshan','GUL002','GUL002A','CGI002'),
('Dhaka','Dhaka','Gulshan','GUL003','GUL003A','CGI003'),
('Dhaka','Dhaka','Banani' ,'BAN001','BAN001A','CGI004'),
('Dhaka','Dhaka','Gulshan','GUL004','GUL004A','CGI005'),
('Dhaka','Dhaka','Gulshan','GUL005','GUL005A','CGI006'),
('Dhaka','Dhaka','Banani' ,'BAN002','BAN002A','CGI007');

-- ---------- Invented messy data for the advanced questions ----------
-- Same 15 rows plus repeat users, a duplicate, a NULL, an unknown cell and a non-Robi user.
CREATE TABLE `default`.user_label_practice AS SELECT * FROM `default`.dw_final_user_label_w;
INSERT INTO `default`.user_label_practice VALUES
('CGI005','880171000001',1,4,5, 300,'2026-12-16'),
('CGI002','880171000002',1,4,5, 650,'2026-12-16'),
('CGI003','880171000003',1,4,5, 200,'2026-12-16'),
('CGI001','880171000009',1,4,5,1200,'2026-12-16'),
('CGI999','880171000016',1,4,5, 500,'2026-12-16'),
('CGI001','880171000017',0,4,5,5000,'2026-12-16'),
('CGI006','880171000018',1,4,5,NULL,'2026-12-16'),
('CGI005','880171000001',1,5,5, 700,'2026-12-17'),
('CGI001','880171000009',1,4,5,1000,'2026-12-17'),
('CGI006','880171000011',1,5,5,1500,'2026-12-17'),
('CGI005','880171000010',1,4,5,1300,'2026-12-17');

-- ---------- Tables from the PDF (named after the question number) ----------
USE hw_pdf;
CREATE TABLE q01_user_terminal (MSISDN VARCHAR(15), Terminal_Model VARCHAR(30));
INSERT INTO q01_user_terminal VALUES ('017xxxxxx01','Iphone 13 pro'),('017xxxxxx02','Samsung S21 FE'),('017xxxxxx01','Samsung A35');
CREATE TABLE q02_division_traffic (Division VARCHAR(20), Data_Traffic_TB DECIMAL(10,2));
INSERT INTO q02_division_traffic VALUES ('Sylhet',3104.56),('Dhaka',14045.24),('Chittagoang',7032.56);
CREATE TABLE q03_user_cell_traffic (MSISDN VARCHAR(15), Cell_ID INT, 5G_Traffic_GB DECIMAL(6,2), 4G_Traffic_GB DECIMAL(6,2), 2G_Traffic_GB DECIMAL(6,2));
INSERT INTO q03_user_cell_traffic VALUES ('017xxxxxx01',4001,1.02,14.32,2.57),('017xxxxxx02',4002,0,1.03,7.22),('017xxxxxx03',4003,4.18,3.76,0.12),('017xxxxxx02',4001,0,4.03,5.81),('017xxxxxx03',4001,2.11,4.22,1.05);
CREATE TABLE q04_division_usercount (Division VARCHAR(20), User_Count_Mn DECIMAL(6,2));
INSERT INTO q04_division_usercount VALUES ('Sylhet',2.14),('Dhaka',5.25),('Chittagoang',3.66),('Khulna',1.81);
CREATE TABLE q05_cell_user (Cell_ID INT, MSISDN VARCHAR(15));
INSERT INTO q05_cell_user VALUES (4001,'017xxxxxx01'),(4001,'017xxxxxx02'),(4001,'017xxxxxx03'),(4001,'017xxxxxx02'),(4002,'017xxxxxx04'),(4002,'017xxxxxx05'),(4002,'017xxxxxx03');
CREATE TABLE q06_user_streaming (MSISDN VARCHAR(15), Streaming_Throughput_Mbps DECIMAL(6,2));
INSERT INTO q06_user_streaming VALUES ('017xxxxxx01',12.5),('017xxxxxx02',8.2),('017xxxxxx01',15.3),('017xxxxxx03',20.1),('017xxxxxx02',10.4);
CREATE TABLE q07_user_terminal (MSISDN VARCHAR(15), Brand VARCHAR(20));
INSERT INTO q07_user_terminal VALUES ('017xxxxxx01','Apple'),('017xxxxxx02','Samsung'),('017xxxxxx03','Samsung'),('017xxxxxx04','Xiaomi');
CREATE TABLE q08_user_traffic_thana (MSISDN VARCHAR(15), Thana VARCHAR(20), Call_Duration_Min DECIMAL(6,2));
INSERT INTO q08_user_traffic_thana VALUES ('017xxxxxx01','Gazipur',12.8),('017xxxxxx02','Gazipur',20.1),('017xxxxxx03','Tongi',15.5),('017xxxxxx04','Sreepur',8.2),('017xxxxxx04','Sreepur',10.6);
CREATE TABLE q09_user_traffic (MSISDN VARCHAR(15), Call_Duration_Min DECIMAL(6,2));
INSERT INTO q09_user_traffic VALUES ('017xxxxxx01',12.5),('017xxxxxx03',20),('017xxxxxx05',15);
CREATE TABLE q10_user_daily_traffic (MSISDN VARCHAR(15), usage_date DATE, Traffic_GB DECIMAL(6,2)); -- also Q11
INSERT INTO q10_user_daily_traffic VALUES ('017xxxxxx01','2026-05-10',2.5),('017xxxxxx01','2026-05-11',3),('017xxxxxx01','2026-05-12',4.5),('017xxxxxx01','2026-05-13',5),('017xxxxxx02','2026-05-10',1.2),('017xxxxxx02','2026-05-11',2.4);
CREATE TABLE q12_user_app_traffic (MSISDN VARCHAR(15), app_id INT, traffic_gb DECIMAL(6,2));
INSERT INTO q12_user_app_traffic VALUES ('017xxxxxx01',101,5),('017xxxxxx02',101,3),('017xxxxxx03',102,4),('017xxxxxx05',102,2);
CREATE TABLE q12_app_info (app_id INT, app_name VARCHAR(20));
INSERT INTO q12_app_info VALUES (101,'YouTube'),(102,'Facebook'),(103,'TikTok');
CREATE TABLE q13_user_app_usage (MSISDN VARCHAR(15), app_name VARCHAR(20), usage_date DATE);
INSERT INTO q13_user_app_usage VALUES ('017xxxxxx01','YouTube','2026-05-01'),('017xxxxxx01','FaceBook','2026-05-02'),('017xxxxxx02','YouTube','2026-05-03'),('017xxxxxx01','Tiktok','2026-05-04'),('017xxxxxx02','YouTube','2026-05-05'),('017xxxxxx01','YouTube','2026-05-06'),('017xxxxxx01','YouTube','2026-05-07'),('017xxxxxx02','YouTube','2026-05-01'),('017xxxxxx02','YouTube','2026-05-03');
CREATE TABLE q14_user_app_traffic (MSISDN VARCHAR(15), app_name VARCHAR(20), traffic_gb DECIMAL(6,2), usage_date DATE);
INSERT INTO q14_user_app_traffic VALUES ('017xxxxxx01','YouTube',2.5,'2026-05-10'),('017xxxxxx02','Facebook',1.2,'2026-05-10'),('017xxxxxx03','YouTube',3,'2026-05-10'),('017xxxxxx04','TikTok',4.5,'2026-05-11'),('017xxxxxx05','Facebook',2.8,'2026-05-11'),('017xxxxxx06','YouTube',1.5,'2026-05-11');
CREATE TABLE q16_app_usage (msisdn VARCHAR(15), app_id VARCHAR(20), download_volume_mb INT, sessions INT);
INSERT INTO q16_app_usage VALUES ('017xxxxxx01','Facebook',500,10),('017xxxxxx01','Facebook',300,5),('017xxxxxx02','Youtube',1200,8),('017xxxxxx01','Youtube',900,6),('017xxxxxx02','TikTok',400,4),('017xxxxxx03','TikTok',600,3);
CREATE TABLE q17_app_usage (MSISDN VARCHAR(15), App_id VARCHAR(20), Traffic_mb INT, Usage_date DATE);
INSERT INTO q17_app_usage VALUES ('017xxxxxx01','YouTube',500,'2026-05-01'),('017xxxxxx01','FaceBook',300,'2026-05-02'),('017xxxxxx02','YouTube',1200,'2026-05-03'),('017xxxxxx01','Tiktok',900,'2026-05-04'),('017xxxxxx02','YouTube',400,'2026-05-05'),('017xxxxxx01','YouTube',600,'2026-05-06');
CREATE TABLE q18_network_usage (usage_date DATE, network_type VARCHAR(5), msisdn VARCHAR(15), traffic_mb INT);
INSERT INTO q18_network_usage VALUES ('2024-01-01','4G','017xxxxxx01',120),('2024-01-01','5G','017xxxxxx02',80),('2024-01-02','2G','017xxxxxx03',150),('2024-01-02','4G','017xxxxxx04',200),('2025-01-01','3G','017xxxxxx05',300),('2025-01-01','4G','017xxxxxx06',180);
CREATE TABLE q19_app_usage (usage_date DATE, msisdn VARCHAR(15), protocol_category VARCHAR(20), app_name VARCHAR(20), traffic_gb DECIMAL(6,2));
INSERT INTO q19_app_usage VALUES ('2025-01-01','017xxxxxx01','Streaming','YouTube',5.2),('2025-01-01','017xxxxxx01','Streaming','Netflix',3.8),('2025-01-01','017xxxxxx03','Streaming','YouTube',4.1),('2025-01-01','017xxxxxx01','Gaming','PUBG',2.5),('2025-01-01','017xxxxxx02','Gaming','Free Fire',4),('2025-01-01','017xxxxxx04','VOIP','IMO',1.2),('2025-01-01','017xxxxxx01','VOIP','WhatsApp Call',0.9),('2025-01-01','017xxxxxx02','FileAccess','Google Drive',2),('2025-01-01','017xxxxxx02','FileAccess','Dropbox',250);
CREATE TABLE q20_app_usage (usage_date DATE, msisdn VARCHAR(15), protocol_category VARCHAR(20), app_name VARCHAR(20), traffic_gb DECIMAL(6,2));
INSERT INTO q20_app_usage VALUES ('2025-01-01','017xxxxxx01','Streaming','YouTube',5.2),('2025-01-01','017xxxxxx02','Streaming','Netflix',3.8),('2025-01-01','017xxxxxx03','Streaming','YouTube',4.1),('2025-01-01','017xxxxxx04','Streaming','Bongo',1),('2025-01-01','017xxxxxx05','Streaming','Hoichoi',0.8);
