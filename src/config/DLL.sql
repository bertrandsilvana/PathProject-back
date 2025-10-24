CREATE DATABASE Pathproject;
USE Pathproject;
CREATE TABLE Usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) UNIQUE NOT NULL,
    contrasena_hash VARCHAR(255) NOT NULL
);
CREATE TABLE Proyecto (
    id_proyecto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    fecha_inicio DATE,
    duracion_total INT,
    id_usuario INT,
    FOREIGN KEY (id_usuario) REFERENCES Usuario(id_usuario) ON DELETE CASCADE
);
CREATE TABLE Tarea (
    id_tarea INT AUTO_INCREMENT PRIMARY KEY,
    id_proyecto INT NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    duracion_estimada INT NOT NULL,
    es_critica BOOLEAN DEFAULT FALSE,
    tiempo_inicio_temprano INT,
    tiempo_final_temprano INT,
    tiempo_inicio_tardio INT,
    tiempo_final_tardio INT,
    holgura INT,
    FOREIGN KEY (id_proyecto) REFERENCES Proyecto(id_proyecto) ON DELETE CASCADE
);
CREATE TABLE Dependencia (
    id_dependencia INT AUTO_INCREMENT PRIMARY KEY,
    id_tarea INT NOT NULL,
    id_predecesora INT NOT NULL,
    FOREIGN KEY (id_tarea) REFERENCES Tarea(id_tarea) ON DELETE CASCADE,
    FOREIGN KEY (id_predecesora) REFERENCES Tarea(id_tarea) ON DELETE CASCADE
);
CREATE TABLE ResultadoCPM (
    id_resultado INT AUTO_INCREMENT PRIMARY KEY,
    id_proyecto INT NOT NULL,
    fecha_calculo DATETIME NOT NULL,
    camino_critico TEXT,
    duracion_total INT,
    FOREIGN KEY (id_proyecto) REFERENCES Proyecto(id_proyecto) ON DELETE CASCADE
);
CREATE TABLE AlertaCPM (
    id_alerta INT AUTO_INCREMENT PRIMARY KEY,
    id_proyecto INT NOT NULL,
    fecha DATETIME NOT NULL,
    descripcion_cambio TEXT,
    camino_critico_antes TEXT,
    camino_critico_despues TEXT,
    FOREIGN KEY (id_proyecto) REFERENCES Proyecto(id_proyecto) ON DELETE CASCADE
);

