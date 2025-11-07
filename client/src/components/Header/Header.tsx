import { AppBar, Toolbar, Typography } from "@mui/material"
import Link from "next/link"
import "./Header.scss"

export const Header = () => {
    return <AppBar component={"nav"} sx={{ backgroundColor: "background.default" }} className="header">
            <Toolbar sx={{ display: "flex", justifyContent: "center", gap: 5 }}>
                <Link href="/">
                    <Typography variant="h6">
                        Главная
                    </Typography>
                </Link>
                <Link href="/add">
                    <Typography variant="h6">
                        Добавить контракт
                    </Typography>
                </Link>
                <Link href="/show">
                    <Typography variant="h6">
                        Посмотреть контракт
                    </Typography>
                </Link>
            </Toolbar>
    </AppBar>
    
}