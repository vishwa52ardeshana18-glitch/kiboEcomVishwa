FROM mcr.microsoft.com/playwright:v1.58.0-jammy

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npx playwright install --with-deps chromium

ENV BASE_URL=https://demowebshop.tricentis.com
ENV CI=true

CMD ["npx", "playwright", "test", "--project=chromium"]
