"use client";

import { Button, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useState } from "react";
import { getSepoliaProvider } from "../../provider";
import { contactFactory } from "../../contracts/contactFactory";
import { ethers } from "ethers";

export const AddContact = () => {
    const [telegram, setTelegram] = useState("");
    const [discord, setDiscord] = useState("");
    const [error, setError] = useState<string>("");
    const [success, setSuccess] = useState<string>("");

    const handleAddContact = async () => {
        console.log("add contact");
        const provider = await getSepoliaProvider();
        const signer = await provider.getSigner();

        const factory = await contactFactory();
        const contactFactoryWithSigner = factory.connect(signer) as ethers.Contract;

        if (telegram.trim() === "" && discord.trim() === "") 
        {
            setError("Telegram - обязателен для заполнения");
            return;
        }

        try {
            let response: any;
            if (discord.trim() === "")
                response = await contactFactoryWithSigner["createContact(string)"](telegram);
            else
                response = await contactFactoryWithSigner["createContact(string,string)"](telegram, discord);

            console.log("response:", response);
            setSuccess("Контакт успешно добавлен. Hash: " + response.hash);
        } catch (error) {
            console.error(error);
            setError("Ошибка при добавлении контакта");
        }
    }
    
    return <Box sx={{ display: "flex", flexDirection: "column", gap: 2, justifyContent: "flex-start", alignItems: "flex-start" }}>
        <Typography variant="h4">Добавить контакт</Typography>
        <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
            <TextField label="Telegram" value={telegram} onChange={(e) => setTelegram(e.target.value)} />
            <TextField label="Discord" value={discord} onChange={(e) => setDiscord(e.target.value)} />
        </Box>
        <Button variant="contained" color="primary" onClick={handleAddContact}>Добавить</Button>
        {error && <Typography variant="body1" color="error">{error}</Typography>}
        {success && <Typography variant="body1" color="success">{success}</Typography>}
    </Box>
}