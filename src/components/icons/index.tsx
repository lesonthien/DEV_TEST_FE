import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import AddShoppingCartRoundedIcon from '@mui/icons-material/AddShoppingCartRounded';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ErrorIcon from '@mui/icons-material/Error';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import InfoIcon from '@mui/icons-material/Info';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import LogoutIcon from '@mui/icons-material/Logout';
import LoopIcon from '@mui/icons-material/Loop';
import MailOutlineTwoToneIcon from '@mui/icons-material/MailOutlineTwoTone';
import Settings from '@mui/icons-material/MiscellaneousServices';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PaymentIcon from '@mui/icons-material/Payment';
import PrintIcon from '@mui/icons-material/Print';
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import ReplyIcon from '@mui/icons-material/Reply';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import SaveIcon from '@mui/icons-material/Save';
import ScreenRotationIcon from '@mui/icons-material/ScreenRotation';
import SearchIcon from '@mui/icons-material/Search';
import Cart from '@mui/icons-material/ShoppingBag';
import SortIcon from '@mui/icons-material/Sort';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import { useTheme } from '@mui/material/styles';
import { SxProps, Theme } from '@mui/system';

import Spinner from '../material/Spinner';
import { Email } from './email';
import { Facebook } from './facebook';
import { Google } from './google';
import { Language } from './language';
import { Password } from './password';
import { Phone } from './phone';
import { Plus } from './plus';
import { RegisterForm } from './register-form';
import { RemoveIcon } from './remove';
import { Stock } from './stock';
import { UserInterface } from './user-interface';
import { ViewAll } from './view-all';

const icons = {
  //Material Icons
  'account-circle': AccountCircleOutlinedIcon,
  reply: ReplyIcon,
  mail: MailOutlineTwoToneIcon,
  edit: EditIcon,
  loop: LoopIcon,
  rotate: ScreenRotationIcon,
  'more-vert': MoreVertIcon,
  close: CloseIcon,
  plus: Plus,
  remove: RemoveIcon,
  home: HomeRoundedIcon,
  order: AddShoppingCartRoundedIcon,
  account: AccountCircleRoundedIcon,
  group: GroupsRoundedIcon,
  support: SupportAgentRoundedIcon,
  payment: PaymentIcon,
  check: CheckCircleIcon,
  'warning-circle': ErrorIcon,
  warning: ReportProblemIcon,
  'info-fill': InfoIcon,
  search: SearchIcon,
  sort: SortIcon,
  logout: LogoutIcon,
  view: RemoveRedEyeIcon,
  log: LibraryBooksIcon,
  settings: Settings,
  'order-error': ProductionQuantityLimitsIcon,
  lock: LockIcon,
  unlock: LockOpenIcon,
  up: ArrowUpwardIcon,
  delete: DeleteIcon,
  print: PrintIcon,
  save: SaveIcon,
  copy: ContentCopyIcon,
  cut: ContentCutIcon,

  // Custom Icon
  'user-interface': UserInterface,
  cart: Cart,
  phone: Phone,
  password: Password,
  email: Email,
  'register-form': RegisterForm,
  facebook: Facebook,
  google: Google,
  'view-all': ViewAll,
  language: Language,
  stock: Stock,
};

type ColorTypes =
  | 'action'
  | 'primary'
  | 'secondary'
  | 'error'
  | 'info'
  | 'success'
  | 'warning'
  | undefined;

export type IconTypes = keyof typeof icons;

type Props = {
  name: IconTypes;
  width?: string | number;
  height?: string | number;
  sx?: SxProps<Theme>;
  size?: string | number;
  color?: ColorTypes;
  fill?: string;
  loading?: boolean;
};

export const Icon = (props: Props) => {
  const theme = useTheme();
  const { loading, name, ...others } = props;
  const Component: any = icons[name];
  const colors = {
    action: theme.palette.action.active,
    primary: theme.palette.primary.main,
    secondary: theme.palette.secondary.main,
    error: theme.palette.error.main,
    success: theme.palette.success.main,
    warning: theme.palette.warning.main,
    info: theme.palette.info.main,
  };

  if (loading) {
    return <Spinner size={24} />;
  }

  return (
    <Component {...others} style={{ ...props.sx }} color={others.color && colors[others.color]} />
  );
};
