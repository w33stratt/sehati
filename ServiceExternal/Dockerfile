#See https://aka.ms/containerfastmode to understand how Visual Studio uses this Dockerfile to build your images for faster debugging.

#FROM mcr.microsoft.com/dotnet/aspnet:6.0 AS base
FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine AS base
WORKDIR /app

#FROM mcr.microsoft.com/dotnet/sdk:6.0 AS build
FROM mcr.microsoft.com/dotnet/sdk:8.0-alpine AS build
WORKDIR /src
COPY ["ServiceExternal/ServiceExternal.csproj", "ServiceExternal/"]
COPY ["MicrovacWebCore/MicrovacWebCore.csproj", "MicrovacWebCore/"]
RUN dotnet restore "ServiceExternal/ServiceExternal.csproj"
COPY . .
WORKDIR "/src/ServiceExternal"

FROM build AS publish
RUN dotnet publish "ServiceExternal.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "ServiceExternal.dll"]