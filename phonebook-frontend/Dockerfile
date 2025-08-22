FROM node:22-alpine

WORKDIR /app

# Install serve globally
RUN npm install -g serve

# Copy only the build folder
COPY build/ ./build

EXPOSE 3000

# Serve the static files
CMD ["serve", "-s", "build", "-l", "3000"]