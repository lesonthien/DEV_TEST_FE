# Giai đoạn 1: Cài đặt dependencies
FROM node:20.13.1 as dependencies

WORKDIR /nextjs-app

# Sao chép file package.json và package-lock.json
COPY package.json package-lock.json ./ 

# Cài đặt dependencies với --legacy-peer-deps để tránh xung đột (nếu cần)
RUN npm install --force --legacy-peer-deps

# Giai đoạn 2: Build ứng dụng
FROM node:20.13.1 as builder

WORKDIR /nextjs-app

# Sao chép toàn bộ mã nguồn
COPY . . 

# Sao chép node_modules từ giai đoạn dependencies
COPY --from=dependencies /nextjs-app/node_modules ./node_modules 

# Truyền biến môi trường vào build
ARG NEXT_PUBLIC_SESSION_PASSWORD_KEY
ARG DB_NAME
ENV NEXT_PUBLIC_SESSION_PASSWORD_KEY=${NEXT_PUBLIC_SESSION_PASSWORD_KEY}
ENV DB_NAME=${DB_NAME}

# Build ứng dụng
RUN echo "Building with NEXT_PUBLIC_SESSION_PASSWORD_KEY=${NEXT_PUBLIC_SESSION_PASSWORD_KEY}" \
    && npm run build

# Giai đoạn 3: Tạo môi trường chạy ứng dụng
FROM node:20.13.1-alpine as runner

WORKDIR /nextjs-app

# Thiết lập môi trường production
ENV NODE_ENV production

# Sao chép các file cần thiết từ giai đoạn build
COPY --from=builder /nextjs-app/next.config.js ./ 
COPY --from=builder /nextjs-app/public ./public 
COPY --from=builder /nextjs-app/.next ./.next 
COPY --from=builder /nextjs-app/node_modules ./node_modules 
COPY --from=builder /nextjs-app/package.json ./package.json 

# Mở cổng 3000
EXPOSE 3000

# Hiển thị biến DB_NAME khi container bắt đầu chạy
CMD echo "Running with DB_NAME=${DB_NAME}" && npm start
