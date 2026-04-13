#See https://aka.ms/containerfastmode to understand how Visual Studio uses this Dockerfile to build your images for faster debugging.

#FROM mcr.microsoft.com/dotnet/aspnet:6.0 AS base
FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine AS base
WORKDIR /app

RUN apk --no-cache add msttcorefonts-installer fontconfig && \
    update-ms-fonts && \
    fc-cache -f

#FROM mcr.microsoft.com/dotnet/sdk:6.0 AS build
FROM mcr.microsoft.com/dotnet/sdk:8.0-alpine AS build
WORKDIR /src
COPY ["ServicePortal/ServicePortal.csproj", "ServicePortal/"]
COPY ["MicrovacWebCore/MicrovacWebCore.csproj", "MicrovacWebCore/"]
RUN dotnet restore "ServicePortal/ServicePortal.csproj"
COPY . .
WORKDIR "/src/ServicePortal"

FROM build AS publish
RUN dotnet publish "ServicePortal.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "ServicePortal.dll"]