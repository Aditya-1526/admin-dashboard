# Admin Dashboard
A responsive admin dashboard built using Next.js, Material UI, Zustand, and NextAuth. The application uses the DummyJSON API for authentication, users data, and products data.
## Features
### Authentication
- Login using DummyJSON authentication API
- Protected dashboard routes
- Authentication managed using NextAuth
- Authentication state stored using Zustand
### Users
- Users list with pagination
- Search users
- View single user details
### Products
- Products list with pagination
- Product search
- Category filter
- View single product details
### State Management
- Zustand used for:
  - Authentication state
  - Users data
  - Products data
- Async API calls handled inside Zustand stores
### Performance Optimization
- API-side pagination
- Client-side caching
- useMemo and useCallback used where needed
- React.memo used for reusable components
## Tech Stack
- Next.js 14
- TypeScript
- Material UI
- Zustand
- NextAuth
- Axios
- DummyJSON API
## Installation
Clone the repository:
```bash
git clone https://github.com/Aditya-1526/admin-dashboard.git
```
Navigate to the project folder:
```bash
cd admin-dashboard
```
Install dependencies:
```bash
npm install
```
Run the development server:
```bash
npm run dev
```
## Environment Variables
Create a `.env.local` file in the root directory and add:
```env
NEXTAUTH_SECRET=your_secret
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=https://dummyjson.com
```
## Demo Credentials
Use the DummyJSON test account:
```text
Username: emilys
Password: emilyspass
```
## Project Structure
```text
src/
├── app/
├── components/
├── store/
├── lib/
├── types/
└── middleware.ts
```
## Why Zustand
Zustand was chosen because it is lightweight, simple to use, and requires less boilerplate compared to Redux. It also supports async actions directly inside the store.
## Caching Strategy
Users and products data are cached inside Zustand stores to reduce unnecessary API requests and improve performance.
## API Used
DummyJSON API
https://dummyjson.com/
## Author
Aditya Dubey
GitHub:
https://github.com/Aditya-1526
