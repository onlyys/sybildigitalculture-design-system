import { default as React } from 'react';

interface Tab {
    label: string;
    icon?: React.ReactNode;
}
interface TabBarProps {
    tabs: Tab[];
    activeTab: number;
    onTabChange: (index: number) => void;
}
declare const TabBar: React.FC<TabBarProps>;
export default TabBar;
//# sourceMappingURL=TabBar.d.ts.map