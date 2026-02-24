
import './App.css'
import Breadcrumbs from './components/Layouts/Breadcrumbs'
import ContentArea from './components/Layouts/ContentArea'
import Footer from './components/Layouts/Footer'
import Header from './components/Layouts/Header'
import Loader from './components/Layouts/Loader'
import ModalWrapper from './components/Layouts/ModalWrapper'
import Navbar from './components/Layouts/Navbar'
import PageWrapper from './components/Layouts/PageWrapper'
import Sidebar from './components/Layouts/Sidebar'
import ThemeSwitcher from './components/Layouts/ThemeSwitcher'
import AuthGuard from './components/Auth/AuthGuard'
import ChangePassword from './components/Auth/ChangePassword'
import ForgetPassword from './components/Auth/ForgotPassword'
import LoginForm from './components/Auth/LoginForm'
import LogoutButton from './components/Auth/LogoutButton'
import OtpVerification from './components/Auth/OtpVerification'
import ProfileCard from './components/Auth/ProfileCard'
import RegisterForm from './components/Auth/RegisterForm'
import ResetPassword from './components/Auth/ResetPassword'
import SocialLogin from './components/Auth/SocialLogin'
import DashboardHome from './components/Dashboard/DashboardHome'
import StatsCard from './components/Dashboard/StatsCard'
import RevenueChart from './components/Dashboard/RevenueChart'
import UserOverview from './components/Dashboard/UserOverview'
import ActivityTimeline from './components/Dashboard/ActivityTimeline'
import QuickActions from './components/Dashboard/QuickActions'
import TopSelling from './components/Dashboard/TopSelling'
import NotificationsPanel from './components/Dashboard/NotificationsPanel'
import ReportsCard from './components/Dashboard/ReportsCard'
import AnalyticsWidget from './components/Dashboard/AnalyticsWidget'
import UserList from './components/Users/UserList'
import UserCard from './components/Users/UserCard'
import UserDetails from './components/Users/UserDetails'
import UserEditForm from './components/Users/UserEditForm'
import UserSearch from './components/Users/UserSearch'
import UserTable from './components/Users/UserTable'
import UserRoleBadge from './components/Users/UserRoleBadge'
import UserFilters from './components/Users/UserFilters'
import UserActivity from './components/Users/UserActivity'
import UserAvatar from './components/Users/UserAvatar'
import ProductList from './components/Products/ProductList'
import ProductCard from './components/Products/ProductCard'
import ProductDetails from './components/Products/ProductDetails'
import ProductForm from './components/Products/ProductForm'
import ProductFilters from './components/Products/ProductFilters'
import ProductGallery from './components/Products/ProductGallery'
import ProductReviews from './components/Products/ProductReviews'
import PriceTag from './components/Products/PriceTag'
import StockBadge from './components/Products/StockBadge'
import CategoryList from './components/Products/CategoryList'
import OrderList from './components/Orders/OrderList'
import OrderCard from './components/Orders/OrderCard'
import OrderDetails from './components/Orders/OrderDetails'
import OrderTracking from './components/Orders/OrderTracking'
import OrderFilters from './components/Orders/OrderFilters'
import OrderTable from './components/Orders/OrderTable'
import OrderSummary from './components/Orders/OrderSummary'
import InvoiceView from './components/Orders/InvoiceView'
import ShippingInfo from './components/Orders/ShippingInfo'
import PaymentInfo from './components/Orders/PaymentInfo'
import GeneralSettings from './components/Settings/GeneralSettings'
import AccountSettings from './components/Settings/AccountSettings'
import PrivacySettings from './components/Settings/PrivacySettings'
import NotificationSettings from './components/Settings/NotificationSettings'
import ThemeSettings from './components/Settings/ThemeSettings'
import LanguageSelector from './components/Settings/LanguageSelector'
import SecuritySettings from './components/Settings/SecuritySettings'
import BackupRestore from './components/Settings/BackupRestore'
import IntegrationSettings from './components/Settings/IntegrationSettings'
import BillingSettings from './components/Settings/BillingSettings'
import NotificationItem from './components/Notifications/NotificationItem'
import NotificationList from './components/Notifications/NotificationList'
import ToastMessage from './components/Notifications/ToastMessage'
import AlertBox from './components/Notifications/AlertBox'
import PushSettings from './components/Notifications/PushSettings'
import EmailSettings from './components/Notifications/EmailSettings'
import SmsSettings from './components/Notifications/SmsSettings'
import InAppNotification from './components/Notifications/InAppNotification'
import NotificationBadge from './components/Notifications/NotificationBadge'
import NotificationBell from './components/Notifications/NotificationBell'
import LineChart from './components/Charts/LineChart'
import BarChart from './components/Charts/BarChart'
import PieChart from './components/Charts/PieChart'
import AreaChart from './components/Charts/AreaChart'
import DonutChart from './components/Charts/DonutChart'
import RadarChart from './components/Charts/RadarChart'
import HeatmapChart from './components/Charts/HeatmapChart'
import ProgressChart from './components/Charts/ProgressChart'
import StatsGraph from './components/Charts/StatsGraph'
import MiniChart from './components/Charts/MiniChart'
import Button from './components/Utilities/Button'
import InputField from './components/Utilities/InputField'
import SelectBox from './components/Utilities/SelectBox'
import DatePicker from './components/Utilities/DatePicker'
import SearchBar from './components/Utilities/SearchBar'  
import Pagination from './components/Utilities/Pagination'
import Tabs from './components/Utilities/Tabs'
import Accordion from './components/Utilities/Accordion'
import Tooltip from './components/Utilities/Tooltip'
import Badge from './components/Utilities/Badge'


function App() {

  return (
    <>
      <Breadcrumbs />
      <ContentArea />
      <Footer />
      <Header />
      <Loader />
      <ModalWrapper />
      <Navbar />
      <PageWrapper />
      <Sidebar />
      <ThemeSwitcher />
      <AuthGuard />
      <ChangePassword />
      <ForgetPassword />
      <LoginForm />
      <LogoutButton />
      <OtpVerification />
      <ProfileCard />
      <RegisterForm />
      <ResetPassword />
      <SocialLogin />
      < DashboardHome />
      < StatsCard />
      <RevenueChart />
      <UserOverview />
      < ActivityTimeline />
      < QuickActions />
      < TopSelling />
      <NotificationsPanel />
      <ReportsCard />
      < AnalyticsWidget />
      < UserList />
      < UserCard />
      < UserDetails />
      < UserEditForm />
      < UserSearch />
      < UserTable />
      < UserRoleBadge />
      < UserFilters />
      < UserActivity />
      < UserAvatar />
      < ProductList />
      < ProductCard />
      < ProductDetails />
      < ProductForm />
      < ProductFilters />
      < ProductGallery />
      < ProductReviews />
      < PriceTag />
      < StockBadge />
      < CategoryList />
      < OrderList />
      <OrderCard />
      <OrderDetails />
      <OrderTracking />
      < OrderFilters />
      <OrderTable />
      <OrderSummary />
      < InvoiceView />
      < ShippingInfo />
      < PaymentInfo />
      < GeneralSettings />
      <AccountSettings />
      < PrivacySettings />
      <NotificationSettings />
      <ThemeSettings />
      <LanguageSelector />
      <SecuritySettings />
      < BackupRestore />
      <IntegrationSettings />
      <BillingSettings />
      <NotificationItem />
      < NotificationList />
      < ToastMessage />
      <AlertBox />
      <PushSettings />
      <EmailSettings />
      <SmsSettings />
      <InAppNotification />
      < NotificationBadge />
      < NotificationBell />
      < LineChart />
      <BarChart />
      < PieChart />
      < AreaChart />
      < DonutChart />
      < RadarChart />
      < HeatmapChart />
      < ProgressChart />
      < StatsGraph />
      < MiniChart />
      < Button />
      <InputField />
      < SelectBox />
      < DatePicker />
      < SearchBar />
      < Pagination />
      < Tabs />
      < Accordion />
      < Tooltip />
      < Badge />



    </>
  )
}

export default App
