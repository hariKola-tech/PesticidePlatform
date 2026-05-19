import { Box, Button } from "@mui/material";

const PopUpScreen = ({ data, onClose }: any) => {
    const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
    return (
        <Box
            sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000
            }}
        >
            <Box
                sx={{
                    backgroundColor: "white",
                    width: 600,
                    height: 300,
                    borderRadius: 2,
                    boxShadow: 10,
                    padding: 2,
                    overflow: "auto"
                }}
            >
                <h3>{data.name}</h3>
                {/* <h5>{JSON.stringify(data, null, 2)}</h5> */}
               {Object.entries(data.data).map(([field, value]) =>
                    <Box sx={{display: "flex"}}> 
                        <label key={field}>{capitalize(field)}: {capitalize(String(value))}</label>  
                    </Box>
                )}
                <Button variant="contained" onClick={onClose}>
                    Close
                </Button>
            </Box>
        </Box>
    );
};

export default PopUpScreen