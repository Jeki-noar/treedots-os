export type NavItem = {
  label: string
  href: string
  icon: string
  children?: NavItem[]
}

export const navigation: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: 'Home',
  },
  {
    label: 'Company',
    href: '/company',
    icon: 'Building2',
    children: [
      { label: 'Org Chart', href: '/company/org-chart', icon: 'Network' },
      { label: 'Company Policy', href: '/company/policy', icon: 'FileText' },
      { label: 'Employee Handbook', href: '/company/handbook', icon: 'BookOpen' },
    ],
  },
  {
    label: 'Departments',
    href: '/departments',
    icon: 'LayoutGrid',
    children: [
      {
        label: 'Supply Chain',
        href: '/supply-chain',
        icon: 'Truck',
        children: [
          { label: 'SOP', href: '/supply-chain/sop', icon: 'ClipboardList' },
          { label: 'Workflow', href: '/supply-chain/workflow', icon: 'GitBranch' },
          { label: 'KPI', href: '/supply-chain/kpi', icon: 'Target' },
          { label: 'Forms', href: '/supply-chain/forms', icon: 'FileInput' },
        ],
      },
      {
        label: 'Sales',
        href: '/sales',
        icon: 'BarChart2',
        children: [
          {
            label: 'FMCG',
            href: '/sales/fmcg',
            icon: 'ShoppingCart',
            children: [
              { label: 'SOP', href: '/sales/fmcg/sop', icon: 'ClipboardList' },
              { label: 'Workflow', href: '/sales/fmcg/workflow', icon: 'GitBranch' },
              { label: 'KPI', href: '/sales/fmcg/kpi', icon: 'Target' },
              { label: 'Forms', href: '/sales/fmcg/forms', icon: 'FileInput' },
            ],
          },
          { label: 'Fresh', href: '/sales/fresh', icon: 'Leaf',
              children: [
              { label: 'SOP', href: '/sales/fmcg/sop', icon: 'ClipboardList' },
              { label: 'Workflow', href: '/sales/fmcg/workflow', icon: 'GitBranch' },
              { label: 'KPI', href: '/sales/fmcg/kpi', icon: 'Target' },
              { label: 'Forms', href: '/sales/fmcg/forms', icon: 'FileInput' },
            ],
           },
          { label: 'Principal', href: '/sales/principal', icon: 'Handshake',
                      children: [
              { label: 'SOP', href: '/sales/fmcg/sop', icon: 'ClipboardList' },
              { label: 'Workflow', href: '/sales/fmcg/workflow', icon: 'GitBranch' },
              { label: 'KPI', href: '/sales/fmcg/kpi', icon: 'Target' },
              { label: 'Forms', href: '/sales/fmcg/forms', icon: 'FileInput' },
            ],
           },
          { label: 'Sales Admin', href: '/sales/admin', icon: 'ClipboardCheck',
                        children: [
              { label: 'SOP', href: '/sales/fmcg/sop', icon: 'ClipboardList' },
              { label: 'Workflow', href: '/sales/fmcg/workflow', icon: 'GitBranch' },
              { label: 'KPI', href: '/sales/fmcg/kpi', icon: 'Target' },
              { label: 'Forms', href: '/sales/fmcg/forms', icon: 'FileInput' },
            ],
           },
        ],
      },
      {
        label: 'Operations',
        href: '/operations',
        icon: 'Warehouse',
        children: [
          { label: 'Warehouse', href: '/operations/warehouse', icon: 'Warehouse',
                        children: [
              { label: 'SOP', href: '/sales/fmcg/sop', icon: 'ClipboardList' },
              { label: 'Workflow', href: '/sales/fmcg/workflow', icon: 'GitBranch' },
              { label: 'KPI', href: '/sales/fmcg/kpi', icon: 'Target' },
              { label: 'Forms', href: '/sales/fmcg/forms', icon: 'FileInput' },
            ],
           },
          { label: 'Inventory', href: '/operations/inventory', icon: 'Package',
                        children: [
              { label: 'SOP', href: '/sales/fmcg/sop', icon: 'ClipboardList' },
              { label: 'Workflow', href: '/sales/fmcg/workflow', icon: 'GitBranch' },
              { label: 'KPI', href: '/sales/fmcg/kpi', icon: 'Target' },
              { label: 'Forms', href: '/sales/fmcg/forms', icon: 'FileInput' },
            ],
           },
          { label: 'Logistics', href: '/operations/logistics', icon: 'Route',
                        children: [
              { label: 'SOP', href: '/sales/fmcg/sop', icon: 'ClipboardList' },
              { label: 'Workflow', href: '/sales/fmcg/workflow', icon: 'GitBranch' },
              { label: 'KPI', href: '/sales/fmcg/kpi', icon: 'Target' },
              { label: 'Forms', href: '/sales/fmcg/forms', icon: 'FileInput' },
            ],
           },
        ],
      },
      {
        label: 'Finance',
        href: '/finance',
        icon: 'DollarSign',
        children: [
          { label: 'SOP', href: '/supply-chain/sop', icon: 'ClipboardList' },
          { label: 'Workflow', href: '/supply-chain/workflow', icon: 'GitBranch' },
          { label: 'KPI', href: '/supply-chain/kpi', icon: 'Target' },
          { label: 'Forms', href: '/supply-chain/forms', icon: 'FileInput' },
        ],
      },
      {
        label: 'HR',
        href: '/hr',
        icon: 'Users',
        children: [
          { label: 'SOP', href: '/supply-chain/sop', icon: 'ClipboardList' },
          { label: 'Workflow', href: '/supply-chain/workflow', icon: 'GitBranch' },
          { label: 'KPI', href: '/supply-chain/kpi', icon: 'Target' },
          { label: 'Forms', href: '/supply-chain/forms', icon: 'FileInput' },
        ],
      },
    ],
  },
  {
    label: 'KPI Dictionary',
    href: '/kpi-dictionary',
    icon: 'BookMarked',
  },
  {
    label: 'Workflow Library',
    href: '/workflow-library',
    icon: 'GitMerge',
  },
  {
    label: 'Forms & Templates',
    href: '/forms',
    icon: 'FolderOpen',
  },
  {
    label: 'Training Center',
    href: '/training',
    icon: 'GraduationCap',
  },
]