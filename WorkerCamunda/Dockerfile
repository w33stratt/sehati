#See https://aka.ms/containerfastmode to understand how Visual Studio uses this Dockerfile to build your images for faster debugging.

#FROM mcr.microsoft.com/dotnet/aspnet:6.0 AS base
FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine AS base
WORKDIR /app

#FROM mcr.microsoft.com/dotnet/sdk:6.0 AS build
FROM mcr.microsoft.com/dotnet/sdk:8.0-alpine AS build
WORKDIR /src
COPY ["WorkerCamunda/WorkerCamunda.csproj", "WorkerCamunda/"]
COPY ["MicrovacWebCore/MicrovacWebCore.csproj", "MicrovacWebCore/"]
RUN dotnet restore "WorkerCamunda/WorkerCamunda.csproj"
COPY . .
WORKDIR "/src/WorkerCamunda"

FROM build AS publish
RUN dotnet publish "WorkerCamunda.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "WorkerCamunda.dll"]