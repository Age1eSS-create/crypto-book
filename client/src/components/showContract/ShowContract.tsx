"use client";

import { Button, Divider, FormControl, InputLabel, List, ListItem, ListItemText, OutlinedInput, Typography } from "@mui/material";
import React, { useState } from "react";
import { getContactByAddress } from "../../utils/getContactByAddress";

export const ShowContract = () => {
  const [address, setAddress] = useState("");
  const [error, setError] = useState<string>("");
  const [contactInfo, setContactInfo] = useState<{ telegram: string, discord: string, desc: string } | null>(null);

  const handleAddContract = async (): Promise<void> => {
    setError("");
    console.log("address:", address);

    if (address.trim() === "") {
      setError("Адрес не может быть пустым");
      return;
    }

    try {
      // Получаем провайдер с автоматическим переключением на Sepolia
      const contactInfo = await getContactByAddress(address);
      setContactInfo(contactInfo);
      console.log("contactInfo:", contactInfo);
    } catch (err: any) {
      console.error(err);
      // Проверяем разные типы ошибок
      if (String(err?.message || "").includes("переключиться на сеть Sepolia")) {
        setError("Не удалось переключиться на Sepolia. Проверь MetaMask.");
      } else if (String(err?.message || "").includes("decode result data")) {
        setError("Похоже, указана неверная сеть или ABI/адрес. Проверь, что сеть — Sepolia.");
      } else if (err?.code === 4001) {
        setError("Переключение сети отменено пользователем");
      } else {
        setError("Ошибка при работе с контрактом");
      }
    }
  };

  return (
    <React.Fragment>
      <Typography variant="h4" sx={{ marginBottom: 2 }}>Посмотреть контракт</Typography>
      <form onSubmit={(e) => { e.preventDefault(); void handleAddContract(); }}>
        <FormControl sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 2 }}>
          <InputLabel>Адрес</InputLabel>
          <OutlinedInput
            label="Адрес (владельца)"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="0x..."
          />
          <Button variant="contained" color="primary" sx={{ width: "240px" }} onClick={handleAddContract}>
            Посмотреть
          </Button>
        </FormControl>
      </form>
      {error && (
        <Typography variant="body1" color="error" sx={{ marginTop: 1 }}>
          {error}
        </Typography>
      )}
      {contactInfo && (
        <List>
          <ListItem>
            <ListItemText primary="Telegram" secondary={contactInfo?.telegram} />
          </ListItem>
          <Divider variant="fullWidth" component="li" />
          <ListItem>
            <ListItemText primary="Discord" secondary={contactInfo?.discord} />
          </ListItem>
          <Divider variant="fullWidth" component="li" />
          <ListItem>
            <ListItemText primary="Desc" secondary={contactInfo?.desc} />
          </ListItem>
      </List>
      )}
    </React.Fragment>
  );
};
