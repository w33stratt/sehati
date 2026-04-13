#See https://aka.ms/containerfastmode to understand how Visual Studio uses this Dockerfile to build your images for faster debugging.

# Use multi-stage builds for a smaller final image
# Start with a base image that has .NET SDK (for building the app)
FROM mcr.microsoft.com/dotnet/sdk:8.0-alpine AS build
WORKDIR /src

# Copy csproj and restore as distinct layers to cache Docker layers
COPY ["ServiceSehati/ServiceSehati.csproj", "ServiceSehati/"]
COPY ["MicrovacWebCore/MicrovacWebCore.csproj", "MicrovacWebCore/"]
COPY ["Model/Model.csproj", "Model/"]
RUN dotnet restore "ServiceSehati/ServiceSehati.csproj"

# Copy everything else and build app
COPY . .
WORKDIR "/src/ServiceSehati"
RUN dotnet publish "ServiceSehati.csproj" -c Release -o /app/publish

# Final stage / image
FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "ServiceSehati.dll"]