import { Button } from "primereact/button";
import "primeicons/primeicons.css";

interface TopMenuProps {
  onToggleMenu: () => void;
}

export const TopMenu = ({ onToggleMenu }: TopMenuProps) => {
  return (
    <div>
      <div className="w-screen h-10 bg-pink-300 pl-3">
        <Button
          className="w-10 h-10 "
          icon="pi pi-bars"
          onClick={onToggleMenu}
        />
      </div>
    </div>
  );
};
