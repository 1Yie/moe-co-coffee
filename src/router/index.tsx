import { Home } from "../pages/home";
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
    }
])

const AppRouter: React.FC = () => {
    return <RouterProvider router={router}/>
}

export default AppRouter;