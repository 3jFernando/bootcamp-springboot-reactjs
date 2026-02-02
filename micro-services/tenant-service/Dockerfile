# =========================
# STAGE 1: BUILD
# =========================
FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /build

# 1. Copiar solo los archivos de configuración (POM)
COPY micro-services/pom.xml micro-services/pom.xml
COPY micro-services/tenants/pom.xml micro-services/tenants/pom.xml
COPY micro-services/tenant-service/pom.xml micro-services/tenant-service/pom.xml

# 2. Instalar el POM padre en el repositorio local (necesario para resolver los hijos)
RUN mvn -f micro-services/pom.xml install -N

# 3. Descargar dependencias de la librería base
RUN mvn -f micro-services/tenants/pom.xml dependency:go-offline -B

# 3. Copiar código e instalar la librería base (necesaria para el microservicio)
COPY micro-services/tenants micro-services/tenants
RUN mvn -f micro-services/tenants/pom.xml clean install -DskipTests

# 4. Descargar dependencias del microservicio
RUN mvn -f micro-services/tenant-service/pom.xml dependency:go-offline -B

# 5. Copiar el código del microservicio y compilar
COPY micro-services/tenant-service micro-services/tenant-service
RUN mvn -f micro-services/tenant-service/pom.xml clean package -DskipTests

# =========================
# STAGE 2: RUNTIME
# =========================
FROM eclipse-temurin:21-jre
WORKDIR /app

COPY --from=build \
  /build/micro-services/tenant-service/target/tenant-service-0.0.1-SNAPSHOT.jar \
  app.jar

EXPOSE 8085
ENTRYPOINT ["java","-jar","app.jar"]
